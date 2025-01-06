import React from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'

function Weather() {

  const [weatherInfo, setweatherInfo] = useState({
    city : "gwalior",
    temp : 20,
    tempMin : 10,
    tempMax : 25,
    humidity : 47,
  })

  let updateInfo = (newInfo) => {

      setweatherInfo(newInfo)
  }


  return (

    <div>
       <SearchBox  updateInfo = {updateInfo}/>
      <br />
      <br />
      <InfoBox info = {weatherInfo}/>
      
    </div>
  )
}

export default Weather
