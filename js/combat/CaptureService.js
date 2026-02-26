// CaptureService.js - handles removing enemy pieces when a capture move occurs
export class CaptureService {

    static captureAt(position, players, attacker){

        const enemy = players
            .flatMap(p=>p.pieces)
            .find(p=>
                p.position===position &&
                p.ownerId!==attacker.ownerId &&
                p.alive
            );

        if(enemy){
            enemy.alive = false;
            enemy.position = null;
        }

        return enemy || null;
    }

}