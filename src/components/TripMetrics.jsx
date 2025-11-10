import { useMemo } from "react";

export default function TripMetrics({ trips }) {
  const metrics = useMemo(() => {
    if (!trips?.length) return { totalDistance: 0, avgSpeed: 0, totalTrips: 0 };

    let totalDistance = 0, totalSpeed = 0, totalEvents = 0;
    trips.forEach(trip => {
      trip.events.forEach(ev => {
        totalDistance += ev.distance || 0;
        totalSpeed += ev.speed || 0;
        totalEvents++;
      });
    });

    return {
      totalDistance: totalDistance.toFixed(2),
      avgSpeed: (totalSpeed / totalEvents).toFixed(2),
      totalTrips: trips.length
    };
  }, [trips]);

  return (
    <div className="p-4 border rounded shadow bg-white">
      <h3>Fleet Metrics</h3>
      <p>Total Trips: {metrics.totalTrips}</p>
      <p>Total Distance: {metrics.totalDistance} km</p>
      <p>Average Speed: {metrics.avgSpeed} km/h</p>
    </div>
  );
}
