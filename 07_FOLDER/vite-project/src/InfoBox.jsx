import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';



function InfoBox({info}) {

   const INIT_URL = "https://images.unsplash.com/photo-1579003593419-98f949b9398f?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

  //  let info = {
  //     city : "indore",
  //     temp : 20,
  //     tempMin : 10,
  //     tempMax : 25,
  //     humidity : 47,
  //     // feelsLike : jsonResponse.min.temp,

  //  }

  

//8 /2 , 
// 


    return (

      
        <Card sx={{ maxWidth: 345 }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="140"
              image={INIT_URL}
              alt="green iguana"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {info.city}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                <p>Temprature = {info.temp}&deg;c</p>
                <p>MIN Temprature = {info.tempMin}&deg;c</p>
                <p>MAX Temprature = {info.tempMax}&deg;c</p>
                <p>Humidity = {info.humidity}&deg;c</p>
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions>
          
          </CardActions>
        </Card>
      );
}

export default InfoBox
