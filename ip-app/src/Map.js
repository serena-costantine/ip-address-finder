import React from "react";
import ReactMapGL, { Marker } from "react-map-gl";

function Map({ latitude, longitude }) {
  const [viewport, setViewport] = React.useState({
    latitude: latitude,
    longitude: longitude,
    zoom: 10,
    width: "100%",
    height: "100%",
  });

  return (
    <ReactMapGL
      {...viewport}
      mapboxAccessToken="6NSqfImCxduRzsJ4rh2a"  // Use your MapTiler API key here
      onMove={(event) => setViewport(event.viewState)}
      mapStyle={`https://api.maptiler.com/maps/basic-v2/style.json?key=6NSqfImCxduRzsJ4rh2a`}  // Correct MapTiler style URL
    >
      <Marker latitude={latitude} longitude={longitude}>
        <div className="mark">📍</div>
      </Marker>
    </ReactMapGL>
  );
}

export default Map;
