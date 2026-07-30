import { useEffect, useState } from "react";
import { hourlyForecast } from "../api/weather-data";
import type { Data } from "../types/interface";

interface HourlyForecastProps {
  data: Data | undefined;
}

const HourlyForecast = ({ data }: HourlyForecastProps) => {
  const [foreCastData, setForeCastData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    setForeCastData(null);
    if (!data?.location?.name) {
      setError("City not found. Please try again.");
      return;
    }
    setError("");
    setForeCastData(null);
    const predictedData = async () => {
      try {
        const response = await hourlyForecast(data.location.name);
        if (!response) {
          setError("Forecast data not available. Please try again.");
          return;
        }
        setForeCastData(response);
      } catch (error) {
        setError("Failed to load forecast. Please try again.");
      }
    };
    predictedData();
  }, [data]);

  if (!foreCastData && !error) {
    return null;
  }
  const hours = foreCastData?.forecast?.forecastday?.[0]?.hour;
  const CurrentTime = foreCastData && new Date(foreCastData.location.localtime);
  const accurateHour = CurrentTime?.getHours() ?? 0;
  const upcomingHours = hours?.slice(accurateHour, accurateHour + 6);
  return (
    <>
      {foreCastData && upcomingHours && (
        <section className="w-full p-4 ">
          <div className="w-full max-w-full relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-transparent border border-white/40 shadow-2xl p-8 mx-auto ">
            <div className="flex flex-col mobile:flex-row mobile:justify-between font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
              <h1>Hourly ForeCast</h1>
              <p> Condition for the next 6 hours</p>
            </div>
            <div className="flex flex-col gap-4 w-full bg-transparent lg:flex-row lg:justify-center sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 ">
              {upcomingHours.map((hour: any) => (
                <div
                  key={hour.time}
                  className="w-full flex flex-col items-center gap-3 justify-center border border-white/40 p-4 rounded-3xl shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/90 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
                >
                  <p className="flex justify-between w-full">
                    <span className="flex items-self text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)] font-bold">
                      {new Date(hour.time).toLocaleTimeString([], {
                        hour: "numeric",
                        hour12: true,
                      })}
                    </span>
                    <span className="text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                      {hour.condition.text}
                    </span>
                  </p>
                  <img src={hour.condition.icon} />
                  <h2 className="text-[30px] relative md:text-[40px] font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                    {hour.temp_c}{" "}
                    <span className="text-[20px] md:text-[30px] absolute bottom-3 font-thin text-xs [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                      °C
                    </span>{" "}
                  </h2>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
export default HourlyForecast;
