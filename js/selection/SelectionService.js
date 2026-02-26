// SelectionService.js - manages selecting a piece and setting a target move in the game state
export class SelectionService {

    static select(state,piece){

        if(piece.ownerId!==state.currentPlayer.id)
            return false;

        state.selectedPiece = piece;
        return true;
    }

    static setTarget(state,target){

        if(!state.selectedPiece) return false;

        state.pendingMove = target;
        state.phase = "confirm";
        return true;
    }

}