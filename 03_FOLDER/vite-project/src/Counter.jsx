import { useState } from "react";

function Counter(){

    let [count, setCount] = useState(0);
    console.log("Component is render 1")
    // console.log(`count = ${count}`)


    function inCount(){
        console.log("Component is render 2")

        setCount(count+1); 
        console.log(count)
        // setCount(count+1);
        // setCount(count+1);
        // setCount(count+1);
        // setCount(count+2);

        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);
        // setCount(prev => prev + 1);

    }

    console.log("Component is render 3")


    return(

        <>
        {console.log("Component is render 4")}
        <h1>COUNTER : {count}</h1>

        <button onClick  = {inCount}>Increase Count</button>
        
        
        
        </>
    )




}

export default  Counter;