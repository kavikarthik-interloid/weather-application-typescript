import Header from "../components/header";
import HeroSection from "../components/hero-section";
import { getData } from "../api/weather-data";
import { useEffect, useState } from "react";
import { conditionImages } from "../components/WeatherImages";
import HourlyForecast from "../components/hourly-forecast";
import type { Data } from "../types/interface";

const Home = () => {
  const [data, setData] = useState<Data | undefined>();
  const [search, setSearch] = useState<string>("");
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const response = await getData("gobi");
      setData(response);
      return response;
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to load weather data.");
      throw error;
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const searchData = await getData(search);
      if (searchData.error) {
        setError(searchData.error.message);
        return;
      }
      setData(searchData);
    } catch (error) {
      console.log("error", error);
      setError("City not found. Please try again.");
    }
  };

  const weatherImage = conditionImages[data?.current?.condition?.text ?? ""];
  return (
    <>
      {error && (
        <div className="absolute right-2 top-20 z-50 rounded-2xl border border-red-400/40 bg-red-500/30 backdrop-blur-2xl px-4 py-2 text-white text-center shadow-2xl animate-[toast_0.5s_ease-out]">
          <h3 className="font-bold text-xl mb-2">Error</h3>
          <p>{error}</p>
        </div>
      )}
      <div
        className="min-h-screen"
        style={{
          backgroundImage: `url(${weatherImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="min-h-screen bg-black/20 backdrop-blur-[2px] border border-white/20 shadow-2xl relative">
          <Header setSearch={setSearch} handleSubmit={handleSubmit} />
          <HeroSection data={data} />
          <HourlyForecast data={data} />
        </div>
      </div>
    </>
  );
};

export default Home;
