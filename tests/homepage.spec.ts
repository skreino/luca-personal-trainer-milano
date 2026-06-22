import { expect, test } from "@playwright/test";

test.describe("Homepage @smoke", () => {
  test("comunica il posizionamento e mostra i percorsi", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/Luca Personal Trainer Milano/);
    await expect(page.getByRole("heading", { level: 1, name: /Il fisico che vuoi/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Un obiettivo/i })).toBeVisible();
    await expect(page.getByText("Coaching Online", { exact: true })).toBeVisible();
    await expect(page.getByText("Personal Training", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Il metodo lascia il segno/i })).toBeVisible();
    await expect(page.getByRole("img", { name: /Trasformazione prima e dopo/i })).toHaveCount(2);
    await expect(page.getByRole("img", { name: /atleta premiata/i })).toBeVisible();
    expect(consoleErrors).toEqual([]);
  });

  test("FAQ e candidatura funzionano", async ({ page }) => {
    await page.goto("/");
    const question = page.getByRole("button", { name: /Devo essere già allenato/i });
    await question.click();
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(/Il punto di partenza è il tuo livello/i)).toBeVisible();

    await page.getByLabel("Nome e cognome").fill("Mario Rossi");
    await page.getByLabel("Telefono").fill("+39 333 1234567");
    await page.getByLabel("Email").fill("mario@example.com");
    await page.getByLabel("Dove vuoi allenarti?").selectOption("Milano");
    await page.getByLabel("Livello attuale").selectOption("Intermedio");
    await page.getByLabel("Il tuo obiettivo").fill("Migliorare forza e composizione corporea");
    await page.getByRole("button", { name: /Invia candidatura/i }).click();
    await expect(page.getByRole("status")).toContainText("Richiesta ricevuta");
  });

  test("menu mobile è operabile e si chiude con Escape", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Apri menu" });
    await menu.click();
    const closeMenu = page.getByRole("button", { name: "Chiudi menu" });
    await expect(closeMenu).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("navigation", { name: "Navigazione mobile" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Apri menu" })).toHaveAttribute("aria-expanded", "false");
  });

  for (const viewport of [
    { width: 375, height: 812, name: "mobile" },
    { width: 768, height: 1024, name: "tablet" },
    { width: 1440, height: 900, name: "desktop" },
  ]) {
    test(`nessun overflow orizzontale su ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        offenders: Array.from(document.querySelectorAll<HTMLElement>("body *"))
          .map((element) => ({ selector: `${element.tagName.toLowerCase()}.${element.className}`, right: Math.round(element.getBoundingClientRect().right) }))
          .filter((item) => item.right > document.documentElement.clientWidth + 1)
          .slice(0, 10),
      }));
      expect(layout.overflow, JSON.stringify(layout.offenders, null, 2)).toBeLessThanOrEqual(1);
    });
  }
});
