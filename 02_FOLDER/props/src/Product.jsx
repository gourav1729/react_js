import "./Product.css"


function Product({title,  carname = "no data", price }){

   
        let style = {backgroundColor : price>20000 ?"green" : "red"}
        

    
        return(
    

            <div className="Product" style = {style}>
                <h1>TITLE : {title} </h1>
                <h1>CARNAME : {carname}</h1>
                <h1>CARNAME : {price}</h1>
               {price>20000 ?  <p>"DISCOUNT of 5%"</p> : <a href = "google.com">GET DISCOUNT FROM HERE</a>}
            
            </div>
        )}


export default Product;