import React from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./01SearchBox.css";
import { useState } from "react";

function MaterialUi() {
  let [city, setCity] = useState("");
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "da621d4bcd4fb30d3ed9db7c12b76f71";

  let getWeatherInfo = async () => {
    let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
    let jsonResponse = await response.json();
    console.log(jsonResponse);
    let result = {
      city : city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.min,
      tempMax: jsonResponse.main.max,
      tempMax: jsonResponse.main.max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feelsLike,
    };
    console.log(result);
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(city);
    setCity("");
    getWeatherInfo();
  };
  return (
    <div className="SearchBox">
      <h3>SEARCH FOR THE WEATHER</h3>
      <form onSubmit={handleSubmit}>
        {/* <TextField id="city" label="City Name" variant="outlined" required /> */}
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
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

export default MaterialUi;
