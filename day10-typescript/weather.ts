type GeoResult = {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
};
  
type GeoResponse = {
    results?: GeoResult[];    // optional: missing when the city isn't found
};

type WeatherResponse = {
    current: {
        temperature_2m: number;
        wind_speed_10m: number;
    };
};



  async function getCoordinates(city: string) : Promise<GeoResult | null>{
    let details = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    let response = await details.json()
   console.log(response)
    if(!response) return null
    if(!response.results) return null
    return response.results[0]

  }

  async function getWeather(longitude: number, latitude: number): Promise<WeatherResponse["current"] | null>{
    let weather= await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`) 
    let response = await weather.json()
   
    if(!response)return null
    
    return response.current;
  }


  async function showWeather(city: string){
    let coordinates  = await getCoordinates(city);

   // console.log(coordinates)

    if(!coordinates) {
        console.log(" Coordinates not found")
        return
    }
    let weather = await getWeather(coordinates.longitude, coordinates.latitude);
    
    if(!weather){
        console.log(" Weather not found")
        return
    }
    console.log(weather.temperature_2m, weather.wind_speed_10m)

  }


  try{
    showWeather("cairo")
    showWeather("casffdsfsfiro")
    
  }
  catch(error){
    console.log(error)
  }
  