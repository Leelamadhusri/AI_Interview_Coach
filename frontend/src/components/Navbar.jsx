import {
AppBar,
Toolbar,
Typography,
Avatar,
IconButton
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

import { useNavigate } from "react-router-dom";

function Navbar(){

const navigate=useNavigate();

return(

<AppBar
position="fixed"
sx={{
background:"#2563eb"
}}
>

<Toolbar>

<Typography
variant="h5"
fontWeight="bold"
sx={{flexGrow:1}}
>

AI Interview Coach

</Typography>

<IconButton color="inherit">

<NotificationsIcon/>

</IconButton>

<Avatar

sx={{
cursor:"pointer",
ml:2,
background:"#7c3aed"
}}

onClick={()=>navigate("/profile")}

>

L

</Avatar>

</Toolbar>

</AppBar>

);

}

export default Navbar;