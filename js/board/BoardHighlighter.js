// BoardHighlighter.js - adds and clears highlight classes for valid move cells
import { BoardQuery } from "./BoardQuery.js";

export class BoardHighlighter {

    static clear(){
        document.querySelectorAll(".valid")
            .forEach(c=>c.classList.remove("valid"));
        document.querySelectorAll(".cell.selected")
            .forEach(c=>c.classList.remove("selected"));
        document.querySelectorAll(".piece.selected")
            .forEach(p=>p.classList.remove("selected"));
    }

    static highlight(cells){

        this.clear();

        cells.forEach(id=>{
            BoardQuery.cell(id)
                ?.classList.add("valid");
        });
    }

    // mark the cell and its piece for the given board position
    static highlightSelected(position){
        this.clear();
        const cell = BoardQuery.cell(position);
        if(cell) cell.classList.add("selected");
        const pieceEl = cell?.querySelector(".piece");
        if(pieceEl) pieceEl.classList.add("selected");
    }

}