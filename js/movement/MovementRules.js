// MovementRules.js - evaluates whether a move direction/type is permitted by a rule
export class MovementRules {

    static directionOK(rule,dx,dy){

        const absDx = Math.abs(dx);
        const absDy = Math.abs(dy);

        const plus = (dx===0 || dy===0);
        const diag = (absDx===absDy);

        if(rule.moveType==="plus") return plus;
        if(rule.moveType==="diagonal") return diag;
        if(rule.moveType==="both") return plus || diag;

        return false;
    }

}