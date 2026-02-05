import {WebSocket} from "ws";
import { Chess } from "chess.js";
import { GAME_OVER, INIT_GAME, MOVE } from "./Messages";

export class Game{
    
    public player1: WebSocket;
    public player2: WebSocket;
    private board: Chess; 
    private startime: Date;
    private movecount = 0;
    constructor (player1: WebSocket , player2: WebSocket){
        this.player1 = player1;
        this.player2 = player2;
        this.board = new Chess(); 
        this.startime = new Date();
        this.player1.send(JSON.stringify({
            type:INIT_GAME,
            payload:{
                colour:"white"
            }
        }))
        this.player2.send(JSON.stringify({
            type:INIT_GAME,
            payload:{
                colour:"black"
            }
        }))
    }
    


    makeMove(socket : WebSocket , move: {from: string, to: string}){
        console.log(move); 
        if(this.movecount%2 === 0 && socket!==this.player1){
            return;
        }
        if(this.movecount%2 === 1 && socket!==this.player2){
            return;
        }
        console.log("in make move did not erarly return") ;
        try{
            console.log("in try");
            this.board.move;
        }catch(e){
            console.log(e);
            return;
        }
        if(this.board.isGameOver()){
            this.player1.send(JSON.stringify({
                type: GAME_OVER,
                payload: {
                    winner : this.board.turn() ==="w"? "White Wins" : "Black Wins"
                }
            }));
            this.player2.send("game_over");
        }

        if(this.movecount%2 !== 0){
            this.player1.send(JSON.stringify({
                type: MOVE , 
                payload:move
            }))
        }else{
            this.player2.send(JSON.stringify({
                type: MOVE , 
                payload:move
            }))
        }
        this.movecount++; 
    }
}