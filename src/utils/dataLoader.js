export const loadTrips = async () => {
  const tripFiles = [
    "/data/trip_1_cross_country.json",
    "/data/trip_2_urban_dense.json",
    "/data/trip_3_mountain_cancelled.json",
    "/data/trip_4_southern_technical.json",
    "/data/trip_5_highway_night.json"
  ];

  try {
    const responses = await Promise.all(tripFiles.map(f => fetch(f)));
    const data = await Promise.all(responses.map(r => r.json()));
    return data;
  } catch (err) {
    console.error("Failed to load trips:", err);
    return [];
  }
};
