// import { useState } from "react";
// import API from "../api";

// function Register() {

//     const [name,setName] = useState("");
//     const [email,setEmail] = useState("");
//     const [password,setPassword] = useState("");

//     const handleRegister = async () => {

//         const response = await API.post("/register",{
//             name,
//             email,
//             password
//         });

//         alert(response.data.message);
//     }

//     return (
//         <div>
//             <h1>Register</h1>

//             <input
//                 placeholder="Name"
//                 onChange={(e)=>setName(e.target.value)}
//             />

//             <input
//                 placeholder="Email"
//                 onChange={(e)=>setEmail(e.target.value)}
//             />

//             <input
//                 type="password"
//                 placeholder="Password"
//                 onChange={(e)=>setPassword(e.target.value)}
//             />

//             <button onClick={handleRegister}>
//                 Register
//             </button>

//         </div>
//     );
// }

// export default Register;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      );

      const data = await response.json();

      alert(data.message);

      if (data.message === "User Registered Successfully") {

        navigate("/");

      }

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div
      style={{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        height:"100vh"
      }}
    >

      <div
        style={{
          width:"400px",
          padding:"30px",
          border:"1px solid gray",
          borderRadius:"10px"
        }}
      >

        <h1>Create Account</h1>

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={{
            width:"100%",
            padding:"10px",
            marginBottom:"10px"
          }}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{
            width:"100%",
            padding:"10px",
            marginBottom:"10px"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={{
            width:"100%",
            padding:"10px",
            marginBottom:"10px"
          }}
        />

        <button
          onClick={registerUser}
          style={{
            width:"100%",
            padding:"10px"
          }}
        >
          Register
        </button>

        <br /><br />

        <button
          onClick={()=>navigate("/")}
          style={{
            width:"100%",
            padding:"10px"
          }}
        >
          Already have an account? Login
        </button>

      </div>

    </div>

  );

}

export default Register;