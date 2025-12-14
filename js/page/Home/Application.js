import HambergerMenu from "../../Service/HambergerMenu.js";

class Application {
    execute() {
        const hambergerMenuController = this.fetchHambergerMenuController();
        const mobileMenu = this.fetchHambergerMenu();
        const hambergerMenu = new HambergerMenu(hambergerMenuController , mobileMenu);
        hambergerMenu.init();
    }
    fetchHambergerMenuController(){
        return window.document.body.querySelector("#toggle-menu-button-container");
    }
    fetchHambergerMenu(){
        return window.document.body.querySelector("#mobile-page-nav");
    }
}
export default Application;