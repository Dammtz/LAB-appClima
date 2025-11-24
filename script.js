
//console.log  ("Hola api clima"); 

async function fetchWeatherData (latitude, longitude ){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const response = await fetch(url); 
    console.log(response);
    //para parsearlo (convertirlo) a un lenguaje que podamos leer
    const data = await response.json();
    console.log (data); 
    console.log (data.elevation);
    console.log (data.current_weather);
    console.log (data.current_weather.temperature);
    console.log (data.current_weather.windspeed);
    return data.current_weather;
}
//Funcion asincrona = promise ya que primero se termina de ejecutar la api por lo que se le pone fetch y asyn anres de la funcion para que todo sea asincrono

//fetchWeatherData( 25.666815, -100.28233);

async function handleFetchClick(){
    console.log ("Boton fetch clickeado");
    const latitude = document.getElementById("latitude-input").value;
    const longitude = document.getElementById("longitude-input").value;
    const currentTemperature = document.getElementById("temp-display");
    const currentWindSpeed = document.getElementById ("wind-display"); 
    
    const current_weather = await fetchWeatherData(latitude, longitude);
    currentTemperature.textContent = current_weather.temperature;
    currentWindSpeed.textContent = current_weather.windspeed;
}