import { expect, test } from "@playwright/test";

test("the three illustrations respect reduced motion", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.goto("/");
	const papers = page.locator(".paper-stack img");
	await expect(papers).toHaveCount(3);
	for (const paper of await papers.all()) {
		await expect(paper).toHaveCSS("animation-name", "none");
		await expect(paper).toBeVisible();
	}
});

test("visitors can open the plan comparison by keyboard", async ({ page }) => {
	await page.goto("/#plans");
	await page.getByRole("link", { name: "Find the right plan for you" }).press("Enter");
	await expect(page).toHaveURL(/\/pricing$/);
	await expect(page.getByRole("table")).toBeVisible();
});

test("yearly pricing shows the total and the equivalent monthly rate", async ({ page }) => {
	await page.goto("/#plans");
	await page.getByText("Yearly", { exact: true }).click();
	await expect(page.getByText("€3.33")).toBeVisible();
	await expect(page.getByText(/€39.99 billed yearly/)).toBeVisible();
	await page.getByText("Monthly", { exact: true }).click();
	await expect(page.getByText("€4.99")).toBeVisible();
	await page.getByRole("radio", { name: "Monthly" }).press("ArrowRight");
	await expect(page.getByRole("radio", { name: "Yearly" })).toBeChecked();
	await expect(page.getByText("€3.33")).toBeVisible();
	await page.getByRole("link", { name: "Find the right plan for you" }).click();
	await expect(page.getByRole("table")).toContainText("500 MB");
});

test("tool links lead to canonical previews and unknown tools return 404", async ({
	page,
	request,
}) => {
	await page.goto("/");
	const links = page.locator("#tools a");
	await expect(links).toHaveCount(6);
	for (const link of await links.all()) {
		const path = await link.getAttribute("href");
		if (!path) throw new Error("Missing tool URL");
		await expect(page.locator(`footer a[href="${path}"]`)).toHaveCount(1);
		const response = await request.get(path);
		expect(response.status()).toBe(200);
		const html = await response.text();
		expect(html).toContain(`href="https://foldo.es${path}"`);
		expect(html).toContain(`<title>${await link.locator("h3").innerText()} — Foldo</title>`);
	}
	expect((await request.get("/unknown-pdf")).status()).toBe(404);
});

test("mobile visitors can reach tools and plans without JavaScript", async ({ browser }) => {
	const page = await browser.newPage({
		javaScriptEnabled: false,
		viewport: { width: 320, height: 640 },
	});
	await page.goto("/");
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
	await page.getByRole("link", { name: "Explore plans" }).click();
	await expect(page.getByRole("heading", { name: "Simple plans. Your way." })).toBeInViewport();
	await page.getByRole("link", { name: "Browse tools" }).click();
	await expect(page.getByRole("heading", { name: "Merge PDF" })).toBeInViewport();
	await page.getByRole("link", { name: "Plans", exact: true }).click();
	await expect(page.getByRole("heading", { name: "Simple plans. Your way." })).toBeInViewport();
	await page.getByRole("contentinfo").getByRole("link", { name: "Merge PDF" }).click();
	await expect(page.getByRole("heading", { name: "Merge PDF" })).toBeVisible();
	await page.close();
});
