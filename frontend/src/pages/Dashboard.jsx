import {

Box,

Grid,

Typography,

Button

}

from "@mui/material";

import {useNavigate} from "react-router-dom";

import Navbar from "../components/Navbar";

import Sidebar from "../components/Sidebar";

import DashboardCard from "../components/DashboardCard";

function Dashboard(){

const navigate=useNavigate();

return(

<>

<Navbar/>

<Sidebar/>

<Box

sx={{

marginLeft:"250px",

padding:4,

marginTop:"80px"

}}

>

<Typography

variant="h4"

fontWeight="bold"

mb={4}

>

Welcome Back 👋

</Typography>

<Grid

container

spacing={3}

>

<Grid item>

<DashboardCard

title="Interviews"

value="12"

color="#2563eb"

/>

</Grid>

<Grid item>

<DashboardCard

title="Average Score"

value="82%"

color="#16a34a"

/>

</Grid>

<Grid item>

<DashboardCard

title="DSA Solved"

value="31"

color="#7c3aed"

/>

</Grid>

<Grid item>

<DashboardCard

title="Rank"

value="#24"

color="#f97316"

/>

</Grid>

</Grid>

<Button

variant="contained"

size="large"

sx={{

mt:5,

borderRadius:3,

paddingX:5

}}

onClick={()=>navigate("/interview")}

>

Start AI Interview

</Button>

</Box>

</>

);

}

export default Dashboard;