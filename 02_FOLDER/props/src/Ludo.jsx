import { useState } from "react"

function Ludo(){

    let [moves, setMoves] = useState({blue: 0, red:0})

    let updateblue = () =>{

        moves.blue += 1
        console.log(`moves.blue = ${moves.blue}`)
        setMoves({...moves})

    }

    



    return(
        <>
        <h1> LUDO GAME </h1>


        <div className="board">

        <p>Blue moves : {moves.blue} </p>
        <button style={{background: "blue"}} onClick={updateblue}> +1</button>


        </div>
        
        
        </>
    )


}

export default Ludo;