import { useState } from "react";

export default function Form02() {

  let [formData, setformData] = useState(({
    fullName:
  }));

  let handleOnChange = (e) => {

    let 

  }
  
 
  return (
    
    <form>
        
    
    <label htmlFor="username">Full Name</label>

      <input
        placeholder="enter full name"
        type="text"
        id = "fullName"
        name = "fullName"
        value = {formData.fullName}
        oncChange = {handleOnChange}
      />
      <button>SUBMIT</button>
    </form>
  );
}
