

function Counter(){



    let count =  0;

    function inCount(){

        console.log(count)
        return(
           (count++)
        )
       

    }


    return(

        <>
        <h1>CREATING COUNTER </h1>
        <h2>FIRST COUNTER :  {count}</h2>
        
        <button onClick={inCount}>INCREASE COUNT : {count}</button>

        <h2>SECOND COUNTER :  {count}</h2>
        <h2>SECOND COUNTER :  {count}</h2>
        <h2>SECOND COUNTER :  {count}</h2>
        <h2>SECOND COUNTER :  {count}</h2>
        <h2>SECOND COUNTER :  {count}</h2>


        
        </>
    )
}

export default Counter;