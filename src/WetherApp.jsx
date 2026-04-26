import { useState, useEffect } from "react"
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"

export default function WeatherApp(){

    let[newData, setNewData] = useState("")
    let [showCard, setShowCard] = useState(false)
   

    let getNewData = (data) =>{
        if(data){
            setShowCard(true)
        }
        setNewData(data)
    }
    

    return(
        <div style={{textAlign:"center", color:"black"}}>
        <SearchBox takeres={getNewData}/>
        {!showCard && (
        <div className="card placeholder-card">
          <h2>Welcome to WeatherApp</h2>
          <p>Enter a location to get real-time weather updates!</p>
        </div>
      )}
        {showCard &&<InfoBox newData={newData}/>}
        </div>
    )
}