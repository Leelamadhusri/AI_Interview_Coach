// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const loginUser = async () => {
//     try {
//       const response = await fetch(
//         "http://127.0.0.1:8000/login",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             email,
//             password,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (data.access_token) {
//         localStorage.setItem("token", data.access_token);
//         navigate("/dashboard");
//       } else {
//         alert(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//       }}
//     >
//       <div
//         style={{
//           width: "400px",
//           padding: "30px",
//           border: "1px solid gray",
//           borderRadius: "10px",
//         }}
//       >
//         <h1>AI Interview Coach</h1>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           style={{
//             width: "100%",
//             padding: "10px",
//             marginBottom: "10px",
//           }}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           style={{
//             width: "100%",
//             padding: "10px",
//             marginBottom: "20px",
//           }}
//         />

//         <button
//           onClick={loginUser}
//           style={{
//             width: "100%",
//             padding: "10px",
//             marginBottom: "15px",
//           }}
//         >
//           Login
//         </button>

//         <button
//           onClick={() => navigate("/register")}
//           style={{
//             width: "100%",
//             padding: "10px",
//           }}
//         >
//           Create New Account
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Link
} from "@mui/material";

function Login() {

  const navigate = useNavigate();

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const loginUser = async ()=>{

    const response = await fetch(
      "http://127.0.0.1:8000/login",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          email,
          password
        })
      }
    );

    const data = await response.json();

    if(data.access_token){

      localStorage.setItem(
        "token",
        data.access_token
      );

      navigate("/dashboard");

    }

    else{

      alert(data.message);

    }

  }

  return(

<Box

sx={{

height:"100vh",

display:"flex",

justifyContent:"center",

alignItems:"center",

background:
"linear-gradient(135deg,#2196f3,#673ab7)"

}}

>

<Paper

elevation={10}

sx={{

padding:5,

width:420,

borderRadius:4

}}

>

<Typography

variant="h4"

fontWeight="bold"

align="center"

>

AI Interview Coach

</Typography>

<Typography

align="center"

mb={3}

>

Practice Like A Real Interview

</Typography>

<TextField

label="Email"

fullWidth

margin="normal"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<TextField

label="Password"

type="password"

fullWidth

margin="normal"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<Button

variant="contained"

fullWidth

size="large"

sx={{

mt:3

}}

onClick={loginUser}

>

Login

</Button>

<Typography

align="center"

mt={3}

>

Don't have an account?

</Typography>

<Link

component="button"

underline="hover"

onClick={()=>navigate("/register")}

>

Create Account

</Link>

</Paper>

</Box>

);

}

export default Login;