import React, { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");

  //https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}
  //b11585a9d82d2a301f0b96eb602cf5d4

  let API_URL = " https://api.openweathermap.org/data/2.5/weather";
  let API_KEY = "da621d4bcd4fb30d3ed9db7c12b76f71";

  let getWeatherInfo = async () => {
    let response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    let jsonResponse = await response.json();

    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      // feelsLike : jsonResponse.min.temp,
    };

    // console.log(jsonResponse)
    // console.log(result)

    return result;
  };

  let handleChnage = (e) => {
    //  console.log(event.target.value);
    setCity(e.target.value);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(city);
    // getWeatherInfo()
    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);
  };

  return (
    <div>
      <h3>Search for weather</h3>

      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic"
          label="Search"
          variant="outlined"
          required
          value={city}
          onChange={handleChnage}
        />

        <br />
        <br />

        <Button variant="contained" type="submit">
          Contained
        </Button>
      </form>
    </div>
  );
}

export default SearchBox;
