import React, { useState } from "react";
import TripMetrics from "./TripMetrics";
import MapView from "./MapView";
import VehicleList from "./VehicleList";

export default function Dashboard({ trips }) {
  const [selectedTrip, setSelectedTrip] = useState(null);

  return (
    <div className="space-y-6">
      <TripMetrics trips={selectedTrip ? [selectedTrip] : trips} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <VehicleList trips={trips} onSelectTrip={setSelectedTrip} />
        </div>
        <div className="md:col-span-2">
          <MapView trips={selectedTrip ? [selectedTrip] : trips} />
        </div>
      </div>
    </div>
  );
}
