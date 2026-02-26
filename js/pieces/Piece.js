// Piece.js - base class for board pieces, including position, ownership, symbol, and move rules
export class Piece {

    constructor({
        id,
        name,
        symbol,
        ownerId,
        position,
        moveRule
    }){
        this.id = id;
        this.name = name;
        this.symbol = symbol;
        this.ownerId = ownerId;
        this.position = position;

        this.moveRule = moveRule;

        this.alive = true;
    }

}