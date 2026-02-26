// Coord.js - converts between board coordinates (A1) and numeric x/y positions
import { columns, rows } from "../board/BoardConfig.js";

export function toCoord(pos){
    return {
        x: columns.indexOf(pos[0]),
        y: rows.indexOf(parseInt(pos[1]))
    };
}

export function toPos(x,y){
    return columns[x] + rows[y];
}