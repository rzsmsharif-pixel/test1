// PieceFactory.js - creates Piece instances based on provided configuration
import { Piece } from "./Piece.js";

export class PieceFactory {

    static create(data){
        return new Piece(data);
    }

}