import { Color, PieceSymbol, Square } from "chess.js"
import { useState } from "react";
import { Chess } from "chess.js";
export const INIT_GAME = "init_game"
export const MOVE = "move"
export const GAME_OVER = "game_over";

export function Chessboard({ chess1, board, socket, setBoard }: {
    board: ({ square: Square; type: PieceSymbol; color: Color } | null) [][],
    socket: WebSocket,
    setBoard: any,
    chess1: any
}) {
    const [from, setFrom] = useState<null | Square>(null);
    return(
        <div>
            {board.map((rows, i) => {
                return<div key={i} className="flex">
                     {rows.map((square, j) => {
               
               return<div onClick={() => {
                                const sq = `${String.fromCharCode(97 + (j % 8))}${8 - i}` as Square;
                                console.log("Square clicked:", sq);
                                
                                if(from === null){
                                    setFrom(sq);
                                }else{
                                        socket.send(JSON.stringify({
                                            type: MOVE,
                                            payload:{
                                                move:{
                                                    from,
                                                    to: sq
                                                }}
                                        }));
                                        setFrom(null);
                                        chess1.move({from , to: sq});
                                        setBoard(chess1.board());
                                        console.log({from , to: sq});
                                }
                            }} key={j} className={`w-16 h-16 ${(i + j) % 2 === 0 ? 'bg-green-450' : 'bg-white-220'}`}>
                            <div className="flex justify-center p-4 font-bold">
                                {square ? (<img className="w-15" src={`/${square.color === "b" ? square.type : `${square.type.toUpperCase()} copy`}.png`} alt={square.type}/> ) : null}
                            </div>
                        </div>
                    })}
                </div>
            })}
        </div>
    );
}
