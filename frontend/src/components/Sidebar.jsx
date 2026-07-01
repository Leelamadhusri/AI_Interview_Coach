import {

Drawer,

List,

ListItemButton,

ListItemText

}

from "@mui/material";

import {useNavigate} from "react-router-dom";

function Sidebar(){

const navigate=useNavigate();

return(

<Drawer

variant="permanent"

sx={{

width:230,

"& .MuiDrawer-paper":{

width:230,

background:"#1e293b",

color:"white"

}

}}

>

<List sx={{marginTop:"70px"}}>

<ListItemButton

onClick={()=>navigate("/dashboard")}

>

<ListItemText

primary="Dashboard"

/>

</ListItemButton>

<ListItemButton

onClick={()=>navigate("/interview")}

>

<ListItemText

primary="AI Interview"

/>

</ListItemButton>

<ListItemButton

onClick={()=>navigate("/report")}

>

<ListItemText

primary="Reports"

/>

</ListItemButton>

<ListItemButton

onClick={()=>navigate("/history")}

>

<ListItemText

primary="Interview History"

/>

</ListItemButton>

<ListItemButton

onClick={()=>navigate("/leaderboard")}

>

<ListItemText

primary="Leaderboard"

/>

</ListItemButton>

<ListItemButton

onClick={()=>navigate("/profile")}

>

<ListItemText

primary="Profile"

/>

</ListItemButton>

</List>

</Drawer>

);

}

export default Sidebar;