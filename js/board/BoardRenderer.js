// BoardRenderer.js - places piece elements on the board according to game state
import { BoardQuery } from "./BoardQuery.js";

export class BoardRenderer {

    static clearPieces(){
        BoardQuery.allPieces().forEach(p=>p.remove());
    }

    static render(players){

        this.clearPieces();

        players.forEach(player=>{
            player.pieces.forEach(piece=>{
                if(!piece.alive) return;

                const cell = BoardQuery.cell(piece.position);
                if(!cell) return;

                const el = document.createElement("div");
                el.className = "piece";
                el.textContent = piece.symbol;
                el.dataset.id = piece.id;
                el.style.color = player.color;

                cell.appendChild(el);
            });
        });
    }

}