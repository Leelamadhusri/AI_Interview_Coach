import {

Paper,

Typography

}

from "@mui/material";

function DashboardCard({

title,

value,

color

}){

return(

<Paper

elevation={4}

sx={{

padding:3,

borderRadius:4,

width:220,

height:120,

borderLeft:`8px solid ${color}`

}}

>

<Typography

color="gray"

>

{title}

</Typography>

<Typography

variant="h3"

fontWeight="bold"

>

{value}

</Typography>

</Paper>

);

}

export default DashboardCard;