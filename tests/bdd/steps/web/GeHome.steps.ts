import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../../support/world";

Given("que eu abro a página inicial do GE", { timeout: 60_000 }, async function (this: CustomWorld) {
  await this.pages.geHomePage.goto();
});

Then(
  "a vitrine principal deve mostrar pelo menos {int} notícias",
  async function (this: CustomWorld, min: number) {
    await this.pages.geHomePage.assertMinNews(min);
  }
);

Then(
  "a notícia da posição {int} deve ter título, imagem de destaque e resumo",
  async function (this: CustomWorld, indice: number) {
    await this.pages.geHomePage.assertNewsBasicsByHumanIndex(indice);
  }
);

When("eu abro a notícia da posição {int}", async function (this: CustomWorld, indice: number) {
  await this.pages.geHomePage.clickNewsByHumanIndex(indice);
});

Then("devo cair na matéria completa", async function (this: CustomWorld) {
  await this.pages.geHomePage.assertRedirectedToFullArticle();
});
