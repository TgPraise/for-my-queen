import { useEffect, useState } from "react";
import axios from "axios";

export default function useWeather() {

  const [isRaining, setIsRaining] = useState(false);

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(async (position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try {

        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=6743d571d37217488cb4327b32e1e9da`
        );

        const weather = res.data.weather[0].main.toLowerCase();

        if (
          weather.includes("rain") ||
          weather.includes("drizzle") ||
          weather.includes("thunderstorm")
        ) {
          setIsRaining(true);
        }

      } catch (err) {
        console.log(err);
      }

    });

  }, []);

  return { isRaining };
}