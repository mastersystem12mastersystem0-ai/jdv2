import { chromium } from "playwright";

const BASE = "http://localhost:4173";
const results = [];
const ok = (name, pass, extra = "") => {
  results.push({ name, pass });
  console.log(`${pass ? "PASS" : "FAIL"} — ${name}${extra ? ` (${extra})` : ""}`);
};

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`console: ${m.text()}`);
});

await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

// 1. Hero + logo oficial
ok("Hero visible", await page.locator("h1").first().isVisible());
ok("Sello TIF 587", await page.getByText("ESTABLECIMIENTO TIF 587", { exact: false }).first().isVisible());
ok("Logo JD en cabecera", await page.locator("header svg[aria-label*='JD Carnes']").first().isVisible());
ok("Leyenda DESDE 1952 en logo", (await page.locator("header svg[aria-label*='JD Carnes'] text").allTextContents()).some((t) => t.includes("DESDE 1952")));
ok("Logo JD en footer", await page.locator("footer svg[aria-label*='JD Carnes']").first().isVisible());
await page.screenshot({ path: "scripts/shots/desktop-hero.png" });

// 2. Atlas: seleccionar zona picaña + quick add
await page.locator("#cortes").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await page.locator("#cortes button", { hasText: "Picaña / Sirloin" }).click();
await page.waitForTimeout(400);
ok("Zona picaña en panel", await page.locator("#cortes h3", { hasText: "Picaña / Sirloin" }).isVisible());
await page.getByRole("button", { name: "Agregar 1 kg de Picaña al pedido" }).click();
await page.waitForTimeout(400);
ok("Quick add 1 kg picaña", await page.getByText("agregado al pedido").first().isVisible());
await page.screenshot({ path: "scripts/shots/desktop-atlas.png" });

// 3. Guía de términos
await page.getByRole("tab", { name: "Bien cocido" }).click();
await page.waitForTimeout(300);
ok("Término bien cocido 68+", await page.getByText("68+ °C").isVisible());

// 4. Tienda: filtro + orden + peso
await page.locator("#tienda").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await page.getByRole("button", { name: /Cocción lenta/ }).click();
await page.waitForTimeout(500);
let cards = await page.locator("#tienda h3.font-display").count();
ok("Filtro cocción lenta = 2", cards === 2, `cards=${cards}`);
await page.getByRole("button", { name: /^Todos/ }).click();
await page.waitForTimeout(400);
await page.selectOption("#tienda select[aria-label='Ordenar cortes']", "precio-desc");
await page.waitForTimeout(500);
const firstPrice = await page.locator("#tienda .font-display.text-\\[30px\\]").first().textContent();
ok("Orden desc → Filete $549", firstPrice?.includes("549"), firstPrice);
await page.getByRole("group", { name: "Presentación para Filete mignon" }).getByRole("button", { name: "2 kg" }).click();
await page.waitForTimeout(300);
const price2kg = await page.locator("#tienda .font-display.text-\\[30px\\]").first().textContent();
ok("2 kg filete = $1,098", price2kg?.includes("1,098"), price2kg);
await page.getByRole("button", { name: "Agregar", exact: true }).first().click();
await page.waitForTimeout(400);
await page.screenshot({ path: "scripts/shots/desktop-shop.png" });

// 5. Carrito: recolección vs envío + checkout
await page.getByRole("button", { name: /Abrir pedido/ }).click();
await page.waitForTimeout(650);
ok("Drawer abierto", await page.getByRole("dialog", { name: "Tu pedido" }).isVisible());
ok("Recolección gratis por defecto", await page.locator("aside").getByText("Gratis").first().isVisible());
await page.getByRole("button", { name: "Envío refrigerado", exact: true }).click();
await page.waitForTimeout(400);
const totalDelivery = await page.locator("aside footer .font-display").first().textContent();
ok("Total con envío $1,576", totalDelivery?.includes("1,576"), totalDelivery);
await page.screenshot({ path: "scripts/shots/desktop-cart.png" });
await page.getByRole("button", { name: "Recojo en sucursal" }).click();
await page.waitForTimeout(300);
await page.selectOption("aside select[aria-label='Sucursal de recolección']", "tulum");
await page.waitForTimeout(300);
await page.getByRole("button", { name: "Añadir una pieza" }).first().click();
await page.waitForTimeout(300);
await page.getByRole("button", { name: "Confirmar pedido" }).click();
await page.waitForTimeout(1800);
ok("Pedido confirmado", await page.getByText("¡Pedido confirmado!").isVisible());
const code = await page.locator("aside .font-mono").textContent();
ok("Código JD-XXXX", /^JD-\d{4}$/.test(code ?? ""), code);
ok("Método recolección Tulum", await page.getByText("Recolección en Tulum").isVisible());
await page.getByRole("button", { name: "Seguir explorando" }).click();
await page.waitForTimeout(600);
ok("Carrito vacío tras pedido", (await page.locator("header span.animate-pop").count()) === 0);

// 6. Planta: maduración en vivo
await page.locator("#planta").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await page.locator("#planta input[type=range]").fill("45");
await page.waitForTimeout(500);
ok("Maduración 45 → Extremo", await page.getByText("Extremo · 45 días").isVisible());
const merma = await page.getByText(/Merma estimada/).textContent();
ok("Merma 31 %", merma?.includes("31"), merma?.slice(0, 90));
await page.locator("#planta").screenshot({ path: "scripts/shots/desktop-plant.png" });

// 7. Sucursales: punto de recolección
await page.locator("#sucursales").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await page.locator("#sucursales article", { hasText: "Mérida" }).getByRole("button", { name: "Recoger aquí" }).click();
await page.waitForTimeout(400);
ok("Punto Mérida marcado", await page.locator("#sucursales article", { hasText: "Mérida" }).getByText("Recoges aquí").isVisible());
ok("Toast de recolección", await page.getByText("Recogerás en Mérida").first().isVisible());
await page.screenshot({ path: "scripts/shots/desktop-branches.png" });

// 8. Newsletter
await page.locator("footer input[type=email]").fill("no-valido");
await page.getByRole("button", { name: "Apuntarme" }).click();
await page.waitForTimeout(300);
ok("Newsletter rechaza inválido", await page.getByText("Ese correo no parece válido").isVisible());
await page.locator("footer input[type=email]").fill("asador@jdcarnes.mx");
await page.getByRole("button", { name: "Apuntarme" }).click();
await page.waitForTimeout(400);
ok("Newsletter confirma", await page.getByText("¡Estás en la lista!").isVisible());

// 9. Overflow escritorio
const deskOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
ok("Sin overflow horizontal (desktop)", deskOverflow <= 0, `${deskOverflow}px`);

// 10. Móvil
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
mob.on("pageerror", (e) => errors.push(`mobile pageerror: ${e.message}`));
await mob.goto(BASE, { waitUntil: "networkidle" });
await mob.waitForTimeout(1000);
await mob.screenshot({ path: "scripts/shots/mobile-hero.png" });
await mob.getByRole("button", { name: "Abrir menú" }).click();
await mob.waitForTimeout(500);
ok("Menú móvil abre", await mob.getByRole("navigation", { name: "Menú móvil" }).isVisible());
await mob.screenshot({ path: "scripts/shots/mobile-menu.png" });
await mob.getByRole("navigation", { name: "Menú móvil" }).getByText("Tienda").click();
await mob.waitForTimeout(1200);
ok("Ancla tienda navega", (await mob.evaluate(() => window.scrollY)) > 500);
await mob.getByRole("button", { name: "Agregar", exact: true }).first().click();
await mob.waitForTimeout(400);
await mob.getByRole("button", { name: /Abrir pedido/ }).click();
await mob.waitForTimeout(700);
ok("Carrito móvil usable", await mob.getByRole("button", { name: "Confirmar pedido" }).isVisible());
await mob.screenshot({ path: "scripts/shots/mobile-cart.png" });
await mob.keyboard.press("Escape");
await mob.waitForTimeout(500);
const mobOverflow = await mob.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
ok("Sin overflow horizontal (móvil)", mobOverflow <= 0, `${mobOverflow}px`);
await mob.locator("#cortes").scrollIntoViewIfNeeded();
await mob.waitForTimeout(800);
await mob.screenshot({ path: "scripts/shots/mobile-atlas.png" });

const realErrors = errors.filter((e) => !/fonts\.|net::ERR|Failed to load resource/i.test(e));
ok("Sin errores de runtime", realErrors.length === 0, realErrors.slice(0, 3).join(" | "));
if (errors.length) console.log("Avisos de red/console:", [...new Set(errors)].slice(0, 5));

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} comprobaciones superadas`);
process.exit(failed.length ? 1 : 0);