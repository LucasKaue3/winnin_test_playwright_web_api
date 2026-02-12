import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../../support/world";

Given("que estou na tela de cadastro", async function (this: CustomWorld) {
  await this.pages.homeMenu.abrir();
});

When("preencho o nome {string}", async function (this: CustomWorld, nome: string) {
  await this.pages.homeMenu.preencherNome(nome);
});

When("salvo o cadastro", async function (this: CustomWorld) {
  await this.pages.homeMenu.salvar();
});

Then("vejo mensagem de sucesso", async function (this: CustomWorld) {
  await this.pages.homeMenu.validarSucesso();
});
