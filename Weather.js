import React from 'react'
import { useState, useEffect } from 'react'

import Clouds from './images/Clouds.png';
import Clear from './images/Clear.png';
import error from './images/error.png';
import mist from './images/mist.png';
import Rain from './images/Rain.png';



function Weather() {
    const [city, setCity] = useState("")
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState("")
    const [errorMsg, setErrorMsg] = useState("")
    const API_KEY = "3ffde333e26d141c5e21404bda6553d7"
    //const API="https://api.openweathermap.org/data/2.5/weather?q={"mumbai"}&appid=${API_KEY}"


    const myFun = async () => {
        const get = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        const jsonData = await get.json()
        console.log(jsonData)
        setData(jsonData)
        setCity("")

        if (city === "") {
            setErrorMsg("enter city or country")
        }
        else if(jsonData.cod ==='404')
        {
            setErrorMsg("enter valid city")
        }
        else{
            setErrorMsg("")
        }



    }
  


    function handleInput(e) {
        setCity(e.target.value);

    };
   


    return (
        <div className="weather-container">
            <input type="text" placeholder='enter city,country..'value={city} onChange={handleInput} />
            <button onClick={myFun}>🔍</button>


            <div>

                {
                  errorMsg?
                    <div className="error-box">
                    <p>{errorMsg}</p>
                    <img src={error}/>
                    </div>:""
}
                {
                    data && data.weather ?
                        <div className="weather-data">
                            <h1>{data.name}</h1>

                            {/* Only render ONE image based on condition */}
                            {data.weather[0].main === "Clouds" && <img src={Clouds} alt="Clouds" />}
                            {data.weather[0].main === "Clear" && <img src={Clear} alt="Clear" />}
                            {data.weather[0].main === "Mist" && <img src={mist} alt="Mist" />}
                            {data.weather[0].main === "Rain" && <img src={Rain} alt="Rain" />}
                            {data.weather[0].main === "Haze" && <img src={Clouds} alt="Haze" />}
                                   {data.weather[0].main === "Smoke" && <img src={mist} alt="Smoke" />}

                            <h2>{Math.trunc(data.main.temp)}°C</h2>
                            <p>{data.weather[0].description}</p>

                        </div> : ""
                }
            </div>
        </div>

    )
}
export default Weather;