// main.js - entry point: initializes players, pieces, board, and connects UI events
import { PlayerFactory } from "./players/PlayerFactory.js";
import { PieceFactory } from "./pieces/PieceFactory.js";

import { GameState } from "./core/GameState.js";
import { TurnManager } from "./core/TurnManager.js";
import { GameEngine } from "./core/GameEngine.js";

import { BoardBuilder } from "./board/BoardBuilder.js";
import { BoardRenderer } from "./board/BoardRenderer.js";

import { InfoPanel } from "./ui/InfoPanel.js";
import { InputHandler } from "./ui/InputHandler.js";

window.addEventListener("DOMContentLoaded", () => {

    console.log("MAIN START");

    /* DOM */

    const grid = document.getElementById("grid");
    const infoEl = document.getElementById("infoPanel");
    const confirmBtn = document.getElementById("confirmBtn");
    const endTurnBtn = document.getElementById("endTurnBtn");

    /* Players */

    const player1 = PlayerFactory.create({
        id:1,name:"بازیکن اول",color:"darkred"
    });

    const player2 = PlayerFactory.create({
        id:2,name:"بازیکن دوم",color:"darkblue"
    });

    /* Pieces */

    player1.addPiece(
        PieceFactory.create({
            id:1,
            name:"شاه",
            symbol:"♔",
            ownerId:1,
            position:"A1",
            moveRule:{maxDistance:2,moveType:"both"}
        })
    );

    player2.addPiece(
        PieceFactory.create({
            id:2,
            name:"شاه",
            symbol:"♚",
            ownerId:2,
            position:"E5",
            moveRule:{maxDistance:2,moveType:"both"}
        })
    );

    /* Core */

    const state = new GameState([player1,player2]);
    const turnManager = new TurnManager(state);
    const info = new InfoPanel(infoEl);
    const engine = new GameEngine(state,turnManager,info);

    /* Board */

    BoardBuilder.build(grid,id=>engine.chooseTarget(id));
    BoardRenderer.render(state.players);

    info.set(`نوبت ${state.currentPlayer.name}`);

    /* Input */

    InputHandler.bindPieceClick(id=>{
        const piece = state.players
            .flatMap(p=>p.pieces)
            .find(p=>p.id===id);

        engine.selectPiece(piece);
    });

    confirmBtn.addEventListener("click",()=>engine.confirmMove());
    endTurnBtn.addEventListener("click",()=>engine.endTurn());

});