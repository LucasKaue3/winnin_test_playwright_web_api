import { Page, Locator, expect } from "@playwright/test";

export class GeHomePage {
  constructor(private page: Page) {}

  private feedLauncher(): Locator {
    return this.page.locator("#bstn-fd-launcher");
  }

  private vitrinePage(): Locator {
    return this.feedLauncher().locator('.bastian-page[data-index="1"]').first();
  }

  private rootEvg(): Locator {
    return this.vitrinePage().locator("div._evg").first();
  }

  private newsItems(): Locator {
    return this.rootEvg().locator(":scope > div._evt");
  }

  private newsItemByZeroBasedIndex(index0: number): Locator {
    return this.newsItems().nth(index0);
  }

  async goto() {
    await this.page.goto("https://ge.globo.com/", {
      waitUntil: "domcontentloaded",
      timeout: 45_000
    });
    await this.page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await expect(this.feedLauncher()).toBeVisible({ timeout: 15000 });
    await expect(this.rootEvg()).toBeVisible({ timeout: 15000 });
  }

  async assertMinNews(min: number) {
    const count = await this.newsItems().count();
    expect(count, `Esperava no mínimo ${min} notícias dentro do _evg principal, mas encontrei ${count}.`).toBeGreaterThanOrEqual(min);
  }

  async assertNewsBasicsByHumanIndex(humanIndex: number) {
    const index0 = humanIndex - 1;
    expect(index0, "Indice no BDD deve ser >= 1").toBeGreaterThanOrEqual(0);

    const item = this.newsItemByZeroBasedIndex(index0);

    const title = item.locator(".feed-post-header.with-post-chapeu, .feed-post-header, h2 a.feed-post-link, h2 a").first();
    await expect(title, `Notícia ${humanIndex}: não encontrei título no card.`).toBeVisible({ timeout: 10000 });

    const titleText = (await title.innerText()).trim();
    expect(titleText.length, `Notícia ${humanIndex}: título vazio.`).toBeGreaterThan(0);

    const imageLike = item.locator("img, picture img, .feed-media-wrapper, .bstn-fd-picture-image").first();
    await expect(imageLike, `Notícia ${humanIndex}: não encontrei elemento de imagem/capa.`).toBeVisible({ timeout: 10000 });

    const summary = item.locator(".feed-post-body-resumo, .feed-post-body-title h2, .feed-post-body-title p, p").first();
    await expect(summary, `Notícia ${humanIndex}: não encontrei resumo/texto principal.`).toBeVisible({ timeout: 10000 });

    const summaryText = (await summary.innerText()).trim();
    expect(summaryText.length, `Notícia ${humanIndex}: resumo vazio.`).toBeGreaterThan(0);
  }

  async clickNewsByHumanIndex(humanIndex: number) {
    const index0 = humanIndex - 1;
    const item = this.newsItemByZeroBasedIndex(index0);

    const clickable = item.locator("a.feed-post-link, h2 a, a").first();
    await expect(clickable, `Notícia ${humanIndex}: não encontrei link clicável.`).toBeVisible({ timeout: 10000 });
    await clickable.click();
  }

  async assertRedirectedToFullArticle() {
    await expect(this.page).toHaveURL(/\/noticia\//i, { timeout: 20000 });
    await expect(this.page.locator("h1").first()).toBeVisible({ timeout: 15000 });
  }
}
