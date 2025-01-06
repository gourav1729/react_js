

function Form() {

    function handleFormSubmit(event) {
        

        event.preventDefault();
        
        console.log("WE HAVE WRITE SOMETHING")
    }
    


    return(

        <div>

            <h1>MY FORM</h1>

            <form >

            <input placeholder = "writing something"/>
            <button onClick={handleFormSubmit}></button>

            </form>


        </div>
    )
}


export default Form;