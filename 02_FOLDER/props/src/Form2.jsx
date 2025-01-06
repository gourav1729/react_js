// import { useState } from "react";

// export default function Form2() {
//   //   let [fullName, setFuLLname] = useState("HELLO WOLRD");

//   let [formData, setFormData] = useState({
//     username: "",


//   });

//   let handleInputChange = (event) => {
//     setFormData((currData) => {

//         // currData[fieldName] = newValue;
//         // return {...currData}
//         return {...currData, [fieldName] : newValue}

//     })

//     // console.log(newValue);
//     // console.log(fieldName);
//   };

//   let handleSubmit = (event) => {
//     event.preventDefault();

//     console.log("Form submitted0 :", formData);

//     setFormData({
//       fullName: "",
//     });
//   };

//   //   let handleNameChange = (event) => {

//   //     // console.log(event.target.value);
//   //     setFuLLname(event.target.value);

//   //   }

//   return (
//     <form onSubmit={handleSubmit}>
//       <>
//         <label htmlFor="username">Full name</label>
//         <input
//           placeholder="Enter your name"
//           type="text"
//           value={formData.fullName}
//           onChange={handleInputChange}
//           name="username"
//           id="username"
//         />
//         <br />
//         <br />

//         <button>SUBMIT</button>
//       </>
//     </form>
//   );
// }

// //input change -> onchange -> handleNameChange ->  setFuLLname -> fullName ->
// // | ------------------------------------------------------------------|


import { useState } from "react";

export default function Form08() {
  //2)
  //   let [fullName, setFullName] = useState("");

  //2
  //   let [user, setUser] = useState("");

  
  let [formData, setFormData] = useState({
    fullName: "",
    username: "",
  });

 
  let handleInputChange = (event) => {
   
    setFormData((currData) => {
      currData[fieldName] = newValue;
      return { ...currData };
      return { ...currData, [fieldName]: newValue };
     
    });
    // console.log(newValue)
    // console.log(fieldName)
  };


  let handleSubmit = (event) => {
    event.preventDefault(); // Prevents page reload
    console.log("Form Submitted:", formData); // Log form data to console
    setFormData({
      fullName: "",
    });
  };

  //3)
  //   let handleNameChange = (event) => {
  //     // console.log(event.target.value)
  //     setFullName(event.target.value);
  //   };

  //6)
  //   let handleUserName = (event) => {
  //     // console.log(event.target.value)
  //     setUser(event.target.value);
  //   };

  return (
    
    <form onSubmit={handleSubmit}>
    
      <label htmlFor="fullname">Full Name</label>

      <input
        placeholder="enter full name"
        type="text"
        
        value={formData.fullName}
       
        onChange={handleInputChange}
        name="fullName"
        id="fullname"
      />
      <br />
      <br />

     


      <button>SUBMIT</button>
    </form>
  );
}

//11)THO IN THIS WAY HUM REACT FORMS BANATE HAI AND MULTIPLE INPUTS K LIYE HUM EK OBJECT BANA K USME SARE VALUES STORE KARTE HAI.
