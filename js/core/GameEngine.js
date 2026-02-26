// GameEngine.js - core orchestrator; handles selection, move confirmation, captures, and turn logic
import { MovementService } from "../movement/MovementService.js";
import { CaptureService } from "../combat/CaptureService.js";
import { SelectionService } from "../selection/SelectionService.js";
import { VictoryRules } from "../victory/VictoryRules.js";

import { BoardHighlighter } from "../board/BoardHighlighter.js";
import { BoardRenderer } from "../board/BoardRenderer.js";

export class GameEngine {

    constructor(state,turnManager,infoPanel){
        this.state = state;
        this.turnManager = turnManager;
        this.info = infoPanel;
    }

    selectPiece(piece){

        if(!SelectionService.select(this.state,piece))
            return;

        const moves =
            MovementService.getValidMoves(piece);

        // show selected piece/cell and then valid destinations
        BoardHighlighter.highlightSelected(piece.position);
        BoardHighlighter.highlight(moves);

        this.info.set(
            `نوبت ${this.state.currentPlayer.name} - ${piece.name}`
        );
    }

    chooseTarget(target){
        SelectionService.setTarget(this.state,target);
    }

    confirmMove(){

        const s = this.state;
        if(!s.pendingMove) return;

        CaptureService.captureAt(
            s.pendingMove,
            s.players,
            s.selectedPiece
        );

        this.info.set("حرکت ثبت شد");
    }

    endTurn(){

        this.turnManager.endTurn();

        BoardHighlighter.clear();
        BoardRenderer.render(this.state.players);

        const winner =
            VictoryRules.check(this.state.players);

        if(winner){
            this.info.set(`🏆 ${winner.name} پیروز شد`);
            return;
        }

        this.info.set(`نوبت ${this.state.currentPlayer.name}`);
    }

}