import React from "react";

export default function VehicleList({ trips, onSelectTrip }) {
  if (!trips || trips.length === 0) {
    return <p>No trip data available.</p>;
  }

  return (
    <div className="p-4 border rounded shadow bg-white">
      <h3>Vehicle Trips</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">Trip ID</th>
            <th className="border p-2 text-left">Vehicle</th>
            <th className="border p-2 text-left">Start Time</th>
            <th className="border p-2 text-left">End Time</th>
            <th className="border p-2 text-left">Events</th>
          </tr>
        </thead>
        <tbody>
          {trips.map((trip, i) => (
            <tr
              key={i}
              className="hover:bg-blue-50 cursor-pointer"
              onClick={() => onSelectTrip(trip)}
            >
              <td className="border p-2">{trip.tripId || `Trip ${i + 1}`}</td>
              <td className="border p-2">{trip.vehicleId || "Unknown"}</td>
              <td className="border p-2">
                {trip.startTime ? new Date(trip.startTime).toLocaleString() : "-"}
              </td>
              <td className="border p-2">
                {trip.endTime ? new Date(trip.endTime).toLocaleString() : "-"}
              </td>
              <td className="border p-2 text-center">
                {trip.events?.length || 0}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
