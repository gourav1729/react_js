import { useState } from "react"


function UseState(){

    // let arr = useState(100);
    // console.log(arr)

    // let [count, setCount] = useState(100);
    let [count, setCount] = useState(0);
    // console.log("component is re-rendered")
    // console.log(`count VAL IN RE-RENDER STAGE= ${count}`)
    
    console.log("WHAT WILL WE GET IN CONSOLE")
       



    function inCount(){

        // this will not work
        // count += 1;
        // console.log(count)

        // setCount(count+1);
        console.log(`inside inCount, count = ${count}`)
        setCount(10)
       


    }




    return(

        <>
            {/* <h1>HEADER : {count}</h1> */}
            <button onClick={inCount}> INCREASE COUNT : {count}</button>
            {/* <h1>count = {count}</h1>
            <h1>count = {count}</h1>
            <h1>count = {count}</h1>
            <h1>count = {count}</h1>
            <h1>count = {count}</h1>
            <h1>count = {count}</h1> */}
        
        </>
    )
}

export default UseState;