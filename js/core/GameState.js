// GameState.js - holds players, current player index, and selection/move phase data
export class GameState {

    constructor(players){
        this.players = players;

        this.currentPlayerIndex = 0;

        this.selectedPiece = null;
        this.pendingMove = null;

        this.phase = "select";
    }

    get currentPlayer(){
        return this.players[this.currentPlayerIndex];
    }

    clearSelection(){
        this.selectedPiece = null;
        this.pendingMove = null;
        this.phase = "select";
    }

}