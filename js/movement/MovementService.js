// MovementService.js - computes valid moves and checks move legality for pieces
import { columns, rows } from "../board/BoardConfig.js";
import { toCoord, toPos } from "./Coord.js";
import { MovementRules } from "./MovementRules.js";

export class MovementService {

    static isValidMove(piece,target){

        const from = toCoord(piece.position);
        const to = toCoord(target);

        const dx = to.x - from.x;
        const dy = to.y - from.y;

        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);

        if(absDx===0 && absDy===0) return false;

        if(!MovementRules.directionOK(piece.moveRule,dx,dy))
            return false;

        const dist = Math.max(absDx,absDy);
        if(dist > piece.moveRule.maxDistance)
            return false;

        return true;
    }

    static getValidMoves(piece){

        const moves = [];

        columns.forEach((c,x)=>{
            rows.forEach((r,y)=>{
                const pos = toPos(x,y);

                if(this.isValidMove(piece,pos))
                    moves.push(pos);
            });
        });

        return moves;
    }

}