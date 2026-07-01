import {

Card,

CardContent,

Typography

}

from "@mui/material";

function ScoreCard({

title,

value

}){

return(

<Card

sx={{

width:220,

height:120

}}

>

<CardContent>

<Typography>

{title}

</Typography>

<Typography

variant="h4"

fontWeight="bold"

>

{value}

</Typography>

</CardContent>

</Card>

);

}

export default ScoreCard;