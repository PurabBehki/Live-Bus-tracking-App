import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function RecenterMap({ latitude, longitude }) {
  const map = useMap();
  useEffect(() => {
    map.setView([latitude, longitude], map.getZoom());
  }, [latitude, longitude, map]);

  return null;
}

function MapView({ bus }) {
  const latitude = bus?.latitude || 30.3398;
  const longitude = bus?.longitude || 76.3869;

  return (
    <div>
      <MapContainer
        center={[latitude, longitude]}
        zoom={13}
        style={{ height: "480px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <RecenterMap latitude={latitude} longitude={longitude} />
        <Marker position={[latitude, longitude]}>
          <Popup>
            <div>
              <strong>
                {bus ? `${bus.busNumber} - ${bus.currentStop}` : "Bus Location"}
              </strong>
              <br />
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default MapView;