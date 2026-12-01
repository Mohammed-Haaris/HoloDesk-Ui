/** @format */
import { useState, useEffect, useRef } from "react";

interface LocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export const HUDheader = () => {
  const [liveTime, setLiveTime] = useState<Date>(new Date());
  const [location, setLocation] = useState<LocationData | null>(null);
  const [locationName, setLocationName] = useState<string>("SCANNING...");
  const [error, setError] = useState<string | null>(null);

  // Store last fetched coordinates to avoid spamming the reverse geocoding API
  const lastFetchedCoords = useRef<{ lat: number | null; lng: number | null }>({
    lat: null,
    lng: null,
  });

  useEffect(() => {
    const timeId = setInterval(() => {
      setLiveTime(new Date());
    }, 1000);

    return () => clearInterval(timeId);
  }, []);

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    const fetchLocationName = async (lat: number, lng: number) => {
      try {
        const url =
          "https://api.bigdatacloud.net" +
          "/data/reverse-geocode-client" +
          "?latitude=" +
          lat +
          "&longitude=" +
          lng +
          "&localityLanguage=en";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP ERROR : ${response.status}`);
        }

        const data = await response.json();

        const area = data.locality || "";
        const city = data.city || data.principalSubdivision || "";

        const formattedName =
          area && city && area !== city
            ? `${area}, ${city}`
            : city || area || "UNKNOWN SECTOR";

        setLocationName(formattedName);
      } catch (err) {
        console.error("Location fetch error:", err);
        setLocationName("LOCATION UNRESOLVED");
      }
    };

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        setLocation({
          latitude,
          longitude,
          accuracy,
        });
        setError(null);

        // Fetch location name only on first fix or after ~100m movement
        const latDiff = Math.abs(
          latitude - (lastFetchedCoords.current.lat ?? 0),
        );
        const lngDiff = Math.abs(
          longitude - (lastFetchedCoords.current.lng ?? 0),
        );

        if (
          lastFetchedCoords.current.lat === null ||
          latDiff > 0.001 ||
          lngDiff > 0.001
        ) {
          lastFetchedCoords.current = { lat: latitude, lng: longitude };
          fetchLocationName(latitude, longitude);
        }
      },
      (err) => setError(err.message),
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 5000,
      },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);
  return (
    <>
      <header className="px-6 py-4 flex justify-between gap-x-6 border border-cyan-900/60 rounded-2xl">
        <div>
          <h1 className="text-4xl">LUTHOR-HOLO</h1>
          <h2 className="text-2xl">SYSTEM STATUS : ONLINE</h2>
        </div>
        <div>
          <h2 className="text-2xl">Welcome Mohammed haaris</h2>
        </div>

        <div>
          <p className="text-xl">
            Current Date: {liveTime.toLocaleDateString()}
          </p>
          <p className="text-xl">
            Current Time: {liveTime.toLocaleTimeString()}
          </p>
        </div>

        <div>
          <p className="text-xl">
            Location: {error ? `ERROR (${error})` : locationName}
          </p>
          <p>Latitude: {location?.latitude.toFixed(5)}</p>
          <p>Longitude: {location?.longitude.toFixed(5)}</p>
        </div>
      </header>
    </>
  );
};
