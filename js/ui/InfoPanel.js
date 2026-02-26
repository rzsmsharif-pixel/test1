// InfoPanel.js - simple wrapper to update text in the info panel element
export class InfoPanel {

    constructor(element){
        this.el = element;
    }

    set(text){
        this.el.textContent = text;
    }

}