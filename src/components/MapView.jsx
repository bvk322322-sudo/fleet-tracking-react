import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";

export default function MapView({ trips }) {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    if (trips?.length > 0) {
      const allPoints = trips.flatMap(t => t.events.map(e => [e.latitude, e.longitude]));
      setPositions(allPoints);
    }
  }, [trips]);

  return (
    <MapContainer center={[20, 78]} zoom={5} style={{ height: "500px", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {positions.length > 0 && <Polyline positions={positions} />}
      {positions.length > 0 && (
        <Marker position={positions[0]}>
          <Popup>Trip Start</Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
