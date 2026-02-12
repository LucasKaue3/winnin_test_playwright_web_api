import { Page, expect } from "@playwright/test";

export class HomeMenu {
  constructor(private page: Page) {}

  async abrir() {
    await this.page.goto("/cadastro");
  }

  async preencherNome(nome: string) {
    await this.page.getByTestId("nome").fill(nome);
  }

  async salvar() {
    await this.page.getByRole("button", { name: "Salvar" }).click();
  }

  async validarSucesso() {
    await expect(this.page.getByText("Cadastro realizado")).toBeVisible();
  }
}
