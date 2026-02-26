// Player.js - represents a game participant, storing id, name, color and owned pieces
export class Player {

    constructor({id,name,color}){
        this.id = id;
        this.name = name;
        this.color = color;
        this.pieces = [];
    }

    addPiece(piece){
        this.pieces.push(piece);
    }

}