import { useState } from "react";

function LudoBoard(){

    let [moves, setMoves] = useState({blue:0, red:0, yellow:0, green:0})
    // let [count, setCount] = useState(0);

    let updateBlue = () =>{
        moves.blue += 1;
        // console.log(`moves = ${moves}`);
        setMoves({...moves});
        console.log(`moves = ${moves.blue}`);


        // setMoves((prevmoves) => {
        //     return {...prevmoves, blue : moves.blue + 1}
        // })
    }
    let updateRed = () =>{
       
        console.log(moves.red);
        setMoves((prevmoves) => {
            return {...prevmoves,red : moves.red + 1}
        })
    }
    let updateYellow = () =>{
       
        console.log(moves.yellow);
        setMoves((prevmoves) => {
            return {...prevmoves,yellow : moves.yellow + 1}
        })
    }
    let updateGreen = () =>{
       
        console.log(moves.green);
        setMoves((prevmoves) => {
            return {...prevmoves,green: moves.green + 1}
        })
    }



    return(

        <div>
            <h1>GAME BEGINS</h1>
            <div className = "board">

            <p>Blue moves = {moves.blue} </p>
            <button style={{background: "blue"}}  onClick= {updateBlue}>+1</button>

            <p>Red moves = {moves.red}</p>
            <button style={{background: "red"}} onClick= {updateRed}>+1</button>

            <p>Yellow moves = {moves.yellow}</p>
            <button style={{background: "yellow"} } onClick= {updateYellow}>+1</button>

            <p>Green moves = {moves.green}</p>
            <button style={{background: "green"}} onClick= {updateGreen}>+1</button>

             </div>

        </div>
    )


}

export default LudoBoard;