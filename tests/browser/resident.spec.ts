import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("l’accueil et les fenêtres respectent les contrôles d’accessibilité automatiques", async ({
  page,
}) => {
  await page.goto("/");
  const home = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(home.violations).toEqual([]);
  await page.getByRole("button", { name: /Mes repas/ }).click();
  const modal = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(modal.violations).toEqual([]);
});

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
});

test("commandes essentielles accessibles sur tablette sans défilement", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1280, height: 800 },
    { width: 1024, height: 768 },
    { width: 1180, height: 820 },
  ]) {
    await page.setViewportSize(viewport);
    expect(
      await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        width: document.documentElement.scrollWidth,
      })),
    ).toEqual({ height: viewport.height, width: viewport.width });
    const call = page.getByRole("button", { name: /Appeler un soignant/ });
    await expect(call).toBeInViewport({ ratio: 1 });
    for (const box of await page
      .locator(
        ".device-grid button, .device-grid select, .services-grid button",
      )
      .evaluateAll((buttons) =>
        buttons.map((b) => ({
          width: b.getBoundingClientRect().width,
          height: b.getBoundingClientRect().height,
        })),
      )) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.screenshot({ path: "../apercu-resident.png", fullPage: true });
});

test("lumière, télévision et limites de température", async ({ page }) => {
  const light = page.locator("article").filter({
    has: page.getByRole("heading", { name: "Lumière", exact: true }),
  });
  await light.getByRole("button", { name: "Éteindre", exact: true }).click();
  await expect(light.getByText("Éteinte", { exact: true })).toBeVisible();
  await light.getByRole("button", { name: "Allumer", exact: true }).click();
  await light.getByRole("button", { name: "Augmenter la luminosité" }).click();
  await expect(light.getByText("Luminosité à 80 %")).toBeVisible();
  const tv = page
    .locator("article")
    .filter({ has: page.getByRole("heading", { name: "Télévision" }) });
  const channelPicker = tv.getByRole("combobox", { name: "Choisir ma chaîne" });
  await expect(channelPicker).toBeDisabled();
  await tv.getByRole("button", { name: "Allumer", exact: true }).click();
  await expect(channelPicker).toBeEnabled();
  await expect(tv.locator(".tv-channel strong")).toHaveText("France 2");
  await channelPicker.selectOption({ label: "Arte" });
  await expect(tv.locator(".tv-channel strong")).toHaveText("Arte");
  await expect(page.getByRole("status")).toHaveText("Vous regardez Arte.");
  await tv.getByRole("button", { name: "Éteindre", exact: true }).click();
  await expect(channelPicker).toBeDisabled();
  await tv.getByRole("button", { name: "Allumer", exact: true }).click();
  await expect(tv.locator(".tv-channel strong")).toHaveText("Arte");
  await expect(channelPicker).toHaveValue("3");
  await tv.getByRole("button", { name: "Couper le son" }).click();
  await expect(tv.getByText("Muet", { exact: true })).toBeVisible();
  await tv.getByRole("button", { name: "Augmenter le volume" }).click();
  await expect(tv.getByText("40 %", { exact: true })).toBeVisible();
  for (let i = 0; i < 4; i++)
    await page
      .getByRole("button", { name: "Augmenter la température" })
      .click();
  await expect(
    page.getByRole("button", { name: "Augmenter la température" }),
  ).toBeDisabled();
  await expect(page.getByText("26 °C", { exact: true })).toBeVisible();
});

test("les volets peuvent être arrêtés avant la fin", async ({ page }) => {
  await page.getByRole("button", { name: "Fermer", exact: true }).click();
  await expect(page.getByText("Fermeture…")).toBeVisible();
  await expect(page.getByText("Ouverts à 65 %")).not.toBeVisible();
  await page.getByRole("button", { name: "Arrêter", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Arrêter", exact: true }),
  ).toBeDisabled();
  const position = await page.locator(".blind-state>span").textContent();
  // Wait beyond multiple movement ticks: a stopped shutter must remain stationary.
  await page.waitForTimeout(800);
  await expect(page.locator(".blind-state>span")).toHaveText(position!);
});

test("repas, inscription, appel familial et lit fonctionnent", async ({
  page,
}) => {
  await page.getByRole("button", { name: /Mes repas/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: /Poisson au four/ }).click();
  await expect(
    dialog.getByText("Votre choix est enregistré pour cette démonstration."),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Fermer", exact: true }).click();
  await page.getByRole("button", { name: /Mes activités/ }).click();
  await dialog
    .getByRole("button", { name: "M’inscrire", exact: true })
    .first()
    .click();
  await expect(
    dialog.getByRole("button", { name: "Inscrit · Annuler" }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Fermer", exact: true }).click();
  await expect(
    page.getByText(/Aujourd’hui, 10 h 30 · Un tour au jardin/),
  ).toBeVisible();
  await page.getByRole("button", { name: /Mes proches/ }).click();
  await dialog
    .getByRole("button", { name: "Appeler Sophie en vidéo, simulation" })
    .click();
  await expect(dialog.getByText("Appel vidéo simulé")).toBeVisible();
  await expect(dialog.getByText(/Aucune connexion réelle/)).toBeVisible();
  await dialog.getByRole("button", { name: "Raccrocher" }).click();
  await dialog.getByRole("button", { name: "L’album" }).click();
  await expect(dialog.getByRole("img")).toHaveCount(3);
  await dialog.getByRole("button", { name: "Fermer", exact: true }).click();
  await page.getByRole("button", { name: /Mon lit/ }).click();
  await dialog.getByRole("button", { name: "Lecture", exact: true }).click();
  await expect(dialog.getByText("55°", { exact: true })).toBeVisible();
  await dialog.getByRole("button", { name: "À plat", exact: true }).click();
  await expect(dialog.getByText("0°", { exact: true })).toHaveCount(2);
});

test("appel soignant accessible depuis une fenêtre, annulable et clairement simulé", async ({
  page,
}) => {
  await page.getByRole("button", { name: /Mes repas/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: /Appeler un soignant/ }).click();
  await expect(
    dialog.getByText("Demande simulée enregistrée. Aucun soignant contacté."),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Annuler la demande" }).click();
  await expect(
    dialog.getByRole("button", { name: /Appeler un soignant/ }),
  ).toBeVisible();
  // Native dialog traps keyboard focus; Escape returns to the service entry.
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(page.getByRole("button", { name: /Mes repas/ })).toBeFocused();
});

test("préférences persistantes et récupération d’un stockage corrompu", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Mon confort" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: /Des textes plus grands/ }).click();
  await dialog
    .getByRole("button", { name: /Des contrastes renforcés/ })
    .click();
  await dialog.getByRole("button", { name: /Moins d’animations/ }).click();
  await dialog.getByRole("button", { name: /Mes proches/ }).click();
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.locator(".app")).toHaveClass(
    /large-text high-contrast reduced-motion/,
  );
  await expect(page.getByRole("button", { name: /Mes proches/ })).toHaveCount(
    0,
  );
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await page.getByRole("button", { name: "Mon confort" }).click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("button", { name: /Appeler un soignant/ }),
  ).toBeInViewport({ ratio: 1 });
  await page.evaluate(() =>
    localStorage.setItem("resident.preferences.v1", "{broken"),
  );
  await page.reload();
  await expect(page.locator(".app")).not.toHaveClass(/large-text/);
  await expect(page.getByRole("button", { name: /Mes proches/ })).toBeVisible();
});

test("la voix garde une alternative tactile et peut ouvrir les activités", async ({
  page,
}) => {
  await page.getByRole("button", { name: /À la voix/ }).click();
  const dialog = page.getByRole("dialog");
  await dialog
    .getByRole("button", { name: "Éteindre la lumière", exact: true })
    .click();
  await expect(
    dialog.getByText("La lumière est éteinte.", { exact: true }),
  ).toBeVisible();
  await dialog
    .getByRole("button", { name: "Consulter les activités", exact: true })
    .click();
  await expect(
    dialog.getByRole("heading", { name: "Mes activités", exact: true }),
  ).toBeVisible();
  await expect(
    dialog.getByText("Un tour au jardin", { exact: true }),
  ).toBeVisible();
});

test("après installation du cache, rechargement et commandes hors ligne", async ({
  page,
  context,
}) => {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((resolve) =>
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => resolve(),
          { once: true },
        ),
      );
  });
  await context.setOffline(true);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Bonjour, Jeanne." }),
  ).toBeVisible();
  await expect(page.getByText("Hors ligne · simulation locale")).toBeVisible();
  await page.getByRole("button", { name: "Augmenter la température" }).click();
  await expect(page.getByText("23 °C", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Mes repas/ }).click();
  await expect(
    page.getByRole("dialog").getByText("Velouté de légumes"),
  ).toBeVisible();
});

test("sur téléphone, les commandes restent lisibles et l’appel accessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await expect(
    page.getByRole("button", { name: /Appeler un soignant/ }),
  ).toBeInViewport({ ratio: 1 });
  await page.getByRole("button", { name: /Appeler un soignant/ }).click();
  await expect(
    page.getByText("Aucun soignant n’a été contacté.", { exact: true }),
  ).toBeVisible();
});
