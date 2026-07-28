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

  const fetchData = async () => {
    const response = await getData("gobi");
    setData(response);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = await getData(search);
    setData(input);
  };
  if (!data) {
    return null;
  }
  const weatherImage = conditionImages[data?.current?.condition?.text ?? ""];
  return (
    <>
      <div
        className="min-h-screen"
        style={{
          backgroundImage: `url(${weatherImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="min-h-screen bg-black/20 backdrop-blur-[2px] border border-white/20 shadow-2xl">
          <Header setSearch={setSearch} handleSubmit={handleSubmit} />
          <HeroSection data={data} />
          <HourlyForecast data={data} />
        </div>
      </div>
    </>
  );
};

export default Home;
