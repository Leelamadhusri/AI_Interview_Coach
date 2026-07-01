import {
Box,
Paper,
Typography,
Avatar
} from "@mui/material";

import Navbar from "../components/Navbar";

function Profile(){

return(

<>

<Navbar/>

<Box p={5}>

<Paper
sx={{
padding:5,
maxWidth:600
}}
>

<Avatar
sx={{
width:100,
height:100,
mb:3
}}
>
L
</Avatar>

<Typography variant="h5">

Leela Balla

</Typography>

<Typography>

Email:
leelaballa@gmail.com

</Typography>

<Typography>

Total Interviews :
12

</Typography>

<Typography>

Average Score :
82%

</Typography>

</Paper>

</Box>

</>

);

}

export default Profile;