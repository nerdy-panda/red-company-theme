class HambergerMenu {
    controller = null ; 
    menu = null ;
    constructor(controller , menu , showClass ){
        this.controller = controller;
        this.menu = menu ;
    }
    init(){
        this.controller.addEventListener('click',this.controllerClickListener);
    }
    controllerClickListener = () => {
        this.menu.classList.toggle("show-mobile-nav");
    }
}
export default HambergerMenu;