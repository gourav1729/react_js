

function Button() {



    function printHello(event){

        console.log(event)


        console.log("Hello")
    }

    function chaloBye(params) {
        console.log("Bye")
    }

    function chaloBye2(params) {
        console.log("HELLO EVERYONE")
    }



    function handleDblClick(){

        console.log("YOU DOUBLE CLICKED ME")
    }
    
    
    return(

        <div>

        <button onClick={printHello}>Click me!</button>

        <button onClick={ chaloBye}>Chalo bye</button>

        <button onClick={ chaloBye2}>Chalo bye</button>

        {/* <P onDoubleClick ={handleDblClick}>HOVER ME AND I WILL CONSOLE SOMETETHING</P> */}

       


        </div>
    )
}

export default Button;