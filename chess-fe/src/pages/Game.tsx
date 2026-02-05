import { useEffect, useState } from "react";
import { Button } from "../components/Button"
import {Chessboard} from "../components/ChessBoard"
import { UseSocket } from "../hooks/UseSocket";
import {Chess} from "chess.js"
 
export const INIT_GAME = "init_game"
export const MOVE = "move"
export const GAME_OVER = "game_over";




export function Game(){
   const socket = UseSocket();
   const [chess , setChess] = useState(new Chess()); 
   const [board , setBoard] = useState(chess.board())
   const [started , setStarted] = useState(false);
   useEffect(() => {
      if (!socket) return;
      socket.onmessage = (event)=>{
         const message = JSON.parse(event.data);
         switch (message.type) {
              case INIT_GAME:
                  const { fen } = message.payload;
                  const newChess = new Chess(fen);
                  setChess(newChess);
                  setBoard(newChess.board());
                  setStarted(true); 
                  break;
                  
               case MOVE:
                  console.log("in move");
                  const move = message.payload;
                  console.log(move);
                  chess.move(move);
                  setBoard(chess.board());
                  console.log("move made")
                  break;                 
  
              case GAME_OVER:
                  console.log("Game Over");
                  break;
  
              default:
                  console.error("Unknown message type:", message.type);
          }
      };
      
      return () => {
         socket.onclose = null;
      };
  }, [socket, chess]);


   return <div className="justify-center flex">
      <div className="pt-8 max-w-screen-lg w-full">
         <div className="grid grid-cols-6 gap-4 w-full">
            <div className="col-span-4 w-full flex justify-center">
               <Chessboard chess1={chess} setBoard={setBoard} board={board} socket={socket}/>
            </div>
            <div className="col-span-2 bg-gray-990 w-full flex justify-center pt-8">
            {!started && <Button onClick={() => {
               if(!socket) {
                  console.error("Socket is not initialized.");
                  return;
               }
               try{
                  socket.send(JSON.stringify({ type: INIT_GAME }));
               }catch(e) {
                  console.error("Error sending INIT_GAME:",e);
               }
               }}> Play Game </Button>}
               <div>
            </div>
         </div>
      </div>
   </div>
</div>
}