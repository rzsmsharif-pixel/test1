// PlayerFactory.js - factory that instantiates Player objects from data
import { Player } from "./Player.js";

export class PlayerFactory {

    static create(data){
        return new Player(data);
    }

}