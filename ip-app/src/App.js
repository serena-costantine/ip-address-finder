import React, { useEffect, useState } from "react";
//useState: For managing state.     useEffect: For executing side effects (fetching API data after the component mounts).
import axios from "axios";
import Map from "./Map";
import "./App.css";

function App() {
  const [ipData, setIpData] = useState(null);

  useEffect(() => {
    const fetchIpData = async () => {
      try {
        const response = await axios.get("https://ipapi.co/json/");
        setIpData(response.data);
      } catch (error) {        
        console.error("Error fetching IP data:", error);
      }
    };

    fetchIpData();
  }, []);

  return (
    <div className="App">
      <div className="left">
        <h1 className="heading">IP Address Finder</h1>
        {ipData ? (
          <div>
            <p>
              <strong>What's my ipv4 address?</strong>
              <br />
              <span id="ip">{ipData.ip}</span>
            </p>
            
            <p>
              <strong>My Approximate Location: </strong>
              <br />
              <span id="ip">{ipData.city} {ipData.region} {ipData.country_name}</span>
            </p>

            <p>
              <strong>Internet Service Provider [ISP]: </strong>
              <br />
              <span id="ip">{ipData.org}</span>
            </p>
        
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <div className="map">
        {ipData && <Map latitude={ipData.latitude} longitude={ipData.longitude} />}
      </div>
    </div>
  );
}

export default App;
