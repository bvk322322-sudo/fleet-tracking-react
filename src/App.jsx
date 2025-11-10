import { useEffect, useState } from "react";
import { loadTrips } from "./utils/dataLoader";
import MapView from "./components/MapView";
import TripMetrics from "./components/TripMetrics";

function App() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    loadTrips().then(setTrips);
  }, []);

  return (
    <div className="p-4">
      <h1>Fleet Tracking Dashboard</h1>
      <TripMetrics trips={trips} />
      <MapView trips={trips} />
    </div>
  );
}

export default App;
