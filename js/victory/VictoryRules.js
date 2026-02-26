// VictoryRules.js - checks players for win conditions (e.g. capturing the king)
export class VictoryRules {

    static check(players){

        const kings = players.map(p=>
            p.pieces.find(pc=>pc.name==="شاه" && pc.alive)
        );

        if(!kings[0]) return players[1];
        if(!kings[1]) return players[0];

        return null;
    }

}   