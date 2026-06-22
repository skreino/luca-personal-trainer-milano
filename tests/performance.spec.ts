import { expect, test } from "@playwright/test";

test("rispetta i budget frontend @performance", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("heading", { level: 1 }).waitFor();

  const metrics = await page.evaluate(async () => {
    const lcp = await new Promise<number>((resolve) => {
      let latest = 0;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) latest = entry.startTime;
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
      setTimeout(() => { observer.disconnect(); resolve(latest); }, 800);
    });
    const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
    const transferBytes = resources.reduce((sum, resource) => sum + resource.transferSize, 0);
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
    return { lcp, transferBytes, domContentLoaded: navigation.domContentLoadedEventEnd };
  });

  expect(metrics.lcp).toBeLessThan(2500);
  expect(metrics.domContentLoaded).toBeLessThan(2000);
  expect(metrics.transferBytes).toBeLessThan(2_000_000);
});

test("CLS resta entro il budget", async ({ page }) => {
  await page.addInitScript(() => {
    (window as Window & { __cls?: number }).__cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as (PerformanceEntry & { hadRecentInput: boolean; value: number })[]) {
        if (!entry.hadRecentInput) (window as Window & { __cls?: number }).__cls! += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/");
  await page.getByRole("heading", { level: 1 }).waitFor();
  const cls = await page.evaluate(() => (window as Window & { __cls?: number }).__cls || 0);
  expect(cls).toBeLessThan(0.1);
});
