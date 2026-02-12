import { Page } from "@playwright/test";
import { HomeMenu } from "../../../playwright/pages/HomeMenu.page";
import { GeHomePage } from "../../../playwright/pages/GeHome.page";

export class PagesHelper {
  public homeMenu: HomeMenu;
  public geHomePage: GeHomePage;

  constructor(page: Page) {
    this.homeMenu = new HomeMenu(page);
    this.geHomePage = new GeHomePage(page);
  }
}
