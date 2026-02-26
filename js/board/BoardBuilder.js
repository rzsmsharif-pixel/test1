// BoardBuilder.js - constructs the HTML grid for the board and wires cell click callbacks
import { columns, rows } from "./BoardConfig.js";

export class BoardBuilder {

    static build(grid,onCellClick){

        const empty = document.createElement("div");
        empty.className = "cell header";
        grid.appendChild(empty);

        columns.forEach(c=>{
            const h = document.createElement("div");
            h.className = "cell header";
            h.textContent = c;
            grid.appendChild(h);
        });

        rows.forEach(r=>{
            const rowH = document.createElement("div");
            rowH.className = "cell header";
            rowH.textContent = r;
            grid.appendChild(rowH);

            columns.forEach(c=>{
                const id = c+r;
                const cell = document.createElement("div");
                cell.className = "cell";
                cell.dataset.id = id;

                cell.addEventListener("click",()=>onCellClick(id));
                grid.appendChild(cell);
            });
        });
    }

}