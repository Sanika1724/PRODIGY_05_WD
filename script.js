const apiKey = "e8d4b647deb46ba7db12527f5f2c0bc4";

async function getWeather() {

  const city = document.getElementById("city").value;

  if(city === ""){
    alert("Please enter city name");
    return;
  }

  const apiUrl =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {

    const response = await fetch(apiUrl);

    const data = await response.json();

    console.log(data);

    if(data.cod != 200){
      alert("City not found");
      return;
    }

    document.getElementById("temp").innerHTML =
    Math.round(data.main.temp) + "°C";

    document.getElementById("city-name").innerHTML =
    data.name;

    document.getElementById("humidity").innerHTML =
    data.main.humidity + "%";

    document.getElementById("wind").innerHTML =
    data.wind.speed + " km/h";

    const iconCode = data.weather[0].icon;

    document.getElementById("weather-icon").src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  }

  catch(error){

    console.log(error);

    alert("Something went wrong");

  }

}