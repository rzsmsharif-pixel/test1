// TurnManager.js - applies pending moves, advances current player, and resets state at end of turn
export class TurnManager {

    constructor(state){
        this.state = state;
    }

    applyPendingMove(){

        const s = this.state;

        if(!s.pendingMove) return;

        s.selectedPiece.position = s.pendingMove;
    }

    nextPlayer(){
        const s = this.state;

        s.currentPlayerIndex =
            (s.currentPlayerIndex + 1) % s.players.length;
    }

    endTurn(){

        this.applyPendingMove();
        this.nextPlayer();
        this.state.clearSelection();
    }

}