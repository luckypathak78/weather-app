const weatherForm= document.querySelector(".weatherForm");
const CityInput=document.querySelector(".cityInput");
const card=document.querySelector(".card");
const apiKey="45bbf7d5acc5ac69e23445f1d3c46d20";


weatherForm.addEventListener("submit",async event=>{
      event.preventDefault();

      const city= CityInput.value;

      if(city){
           try{
             const weatherDate=await getweatherData(city);
             displayweatherInfo(weatherDate);
           }
           catch(error){
            console.error(error);
            displayError(error);
           }
      }
      else{
        displayError("please enter a city");
      }
});

async function getweatherData(city){
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}`;

    const response=await fetch(apiurl);

    if(!response.ok){
      throw new Error("could not fetch weather data");
    }
    return await response.json();
}

function displayweatherInfo(data){
    const {name:city,
      main:{temp,humidity},
       weather:[{description,id}]}=data;
  card.textContent="";
  card.style.display="flex";

    const cityDisplay=document.createElement("h1");
    const tempDisplay=document.createElement("p");
    const humidityDisply=document.createElement("p");
    const descDisply=document.createElement("p");
    const weatherEmoji=document.createElement("p");

    cityDisplay.textContent=city;
    tempDisplay.textContent=`${(temp-273.15).toFixed(1)}°c`;
    humidityDisply.textContent=`Humidity:${humidity}`;
    descDisply.textContent=description;
    weatherEmoji.textContent=getweatherEmoji(id);


    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisply.classList.add("humidityDispaly");
    descDisply.classList.add("descDispaly");
    weatherEmoji.classList.add("weatherEmoji");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisply);
    card.appendChild(descDisply);
    card.appendChild(weatherEmoji);


}

function getweatherEmoji(weatherId){

  switch(true){
    case(weatherId>=200&& weatherId<300):
     return "🌧️";
  }

  switch(true){
    case(weatherId>=300&& weatherId<400):
     return "🌧️";
  }

  switch(true){
    case(weatherId>=500&& weatherId<600):
     return "🌧️";
  }

  switch(true){
    case(weatherId>=600&& weatherId<700):
     return "❄️";
  }

  switch(true){
    case(weatherId>=700&& weatherId<800):
     return "🌁";
  }

  switch(true){
    case(weatherId===800):
     return "☀️";
  }

  switch(true){
    case(weatherId>=801&& weatherId<810):
     return "💭";
     default:
      return"?";
  }
}
function displayError(message){
   const errorDisplay=document.createElement("p");
   errorDisplay.textContent=message;
   errorDisplay.classList.add("errorDisplay");

   card.textContent="";
   card.style.display="flex";
   card.appendChild(errorDisplay);
}