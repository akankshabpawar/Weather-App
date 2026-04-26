import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import "./SearchBox.css"
import { useState } from 'react';


export default function SearchBox({takeres}){

    let [city, setCity] = useState("")

    let sendReq = async () =>{
        let C_URL = `${import.meta.env.VITE_API_URL}?q=${city}&appid=${import.meta.env.VITE_SEC_KEY}&units=metric`
        let response = await fetch(C_URL);
        let jsonRes = await response.json();
        console.log(jsonRes);
        return {

            name: jsonRes.name,
            country: jsonRes.sys.country,
            main: jsonRes.weather[0].main,
            description: jsonRes.weather[0].description,
            feels_like: jsonRes.main.feels_like,
            tepmrature: jsonRes.main.temp,
            humidity: jsonRes.main.humidity,
            pressure: jsonRes.main.pressure,
            temp_max: jsonRes.main.temp_max,
            temp_min: jsonRes.main.temp_min,
            lon: jsonRes.coord.lon,
            lat: jsonRes.coord.lat
        }
       
    }

    let getWetherData = async(e) =>{
        e.preventDefault();
        let res = await sendReq();
        takeres(res);
        setCity("")
    }
    let getCityName = (e) =>{
        setCity(e.target.value)
        // console.log(city) 
    }

    return(
        <div className='searchbox'>
            <h3 style={{color:"black"}}> Todays Weather Forcast</h3>
            <form onSubmit={getWetherData}>
                <TextField id="standard-basic" label="City" variant="standard" onChange={getCityName} value={city}/>
                <br></br> <br></br>
                <Button type = "submit" variant="contained" endIcon={<SearchIcon />}>
                    Search
                </Button>
            </form>
        
        </div>
    )
}