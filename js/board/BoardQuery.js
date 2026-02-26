// BoardQuery.js - utility methods to lookup cells and piece elements in the DOM
export class BoardQuery {

    static cell(id){
        return document.querySelector(`[data-id="${id}"]`);
    }

    static allPieces(){
        return document.querySelectorAll(".piece");
    }

}