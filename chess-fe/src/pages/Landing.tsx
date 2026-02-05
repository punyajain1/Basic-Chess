import { useNavigate } from "react-router-dom"
import { Button } from "../components/Button";


export function Landing(){
   const nevigate = useNavigate();



     return<div className="flex justify-center">
        <div className="pt-8 max-w-screen-lg">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
               <div className="flex justify-center">
                  <img src={"./image copy 2.png"} className="max-w-96" />
               </div>
               <div>
                  <div>
                     <div className="flex justify-center">
                        <h1 className="text-4xl font-bold text-white">
                           Play Chess Online on #1 site
                        </h1>
                     </div>
                     <div className="mt-4 flex justify-center" >
                        <Button onClick={()=>{nevigate("/game")}}> Play Game </Button>
                     </div>
                  </div>
               </div>
            </div>            
        </div>
     </ div>
}