import { MdLocationOn } from "react-icons/md";
import { FaDroplet } from "react-icons/fa6";
import { LuSun } from "react-icons/lu";
import { WiStrongWind } from "react-icons/wi";
import { MdOutlineVisibility } from "react-icons/md";
import { VscPercentage } from "react-icons/vsc";
import type { Data } from "../types/interface";

interface HeroSectionProps {
  data: Data | undefined;
}
const HeroSection = ({ data }: HeroSectionProps) => {
  if (!data) {
    return null;
  }
  const details = data.location;
  const current = data.current;

  if (!details?.localtime) {
    return;
  }
  const localTime = new Date(details.localtime);

  const formattedDate = localTime.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedTime = localTime.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <>
      {details && current && (
        <section className="w-full h-fit py-4 md:py-10 px-4 flex justify-center">
          <div className="w-full max-w-full relative overflow-hidden rounded-3xl bg-transparent border border-white/40 shadow-2xl p-8 mx-auto ">
            <div className="w-full p-4">
              <div className="flex flex-col justify-center items-center gap-1 font-outline pb-2">
                <span className="text-white [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)]">
                  {formattedTime}
                </span>

                <h2 className="flex items-center gap-2 align-center font-semibold md:text-xl text-white [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)]">
                  <MdLocationOn className="text-red-700" /> {details.name}
                </h2>
              </div>
              <div className="flex flex-col text-center justify-center w-full gap-2">
                <span className="font-medium text-white [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)]">
                  {formattedDate}
                </span>
                <span className="text-[50px] md:text-[80px] font-bold font-inter text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                  {" "}
                  {current.temp_c.toFixed(0)}
                  <span className="text-[25px] md:text-[40px] relative bottom-4 font-thin text-xs">
                    °C
                  </span>{" "}
                </span>
                <span className="w-fit flex self-center text-sm [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)] font-bold  font-Outfit px-2 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg text-white md:text-md">
                  Feels Like: {current.feelslike_c} °C
                </span>
                <span className="text-white">
                  {details.region}, {details.country}
                </span>
                <ul className="flex justify-center items-center gap-1">
                  <li className="md:text-xl font-outline font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)] ">
                    {current.condition.text}
                  </li>
                  <img
                    src={`https:${current.condition.icon}`}
                    alt={current.condition.text}
                    className="w-10 h-10 md:w-15 md:h-15"
                  />
                </ul>
              </div>
              <div className="flex gap-4 justify-center pb-3">
                <span className="bg-linear-to-br from-blue-600 via-sky-500 to-cyan-300 font-Outfit px-2 py-1 md:px-4 md:py-2 rounded-md md:rounded-2xl text-white md:text-xl">
                  Lat: {details.lat.toFixed(1)}
                </span>
                <span className="bg-linear-to-br from-blue-600 via-sky-500 to-cyan-300 font-Outfit px-2 py-1 md:px-4 md:py-2 rounded-md md:rounded-2xl text-white md:text-xl">
                  Lon: {details.lon.toFixed(1)}
                </span>
              </div>
            </div>
            <div className="mx-auto max-w-7xl grid gap-4 grid-cols-1 mobile:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              <div className="flex h-fit w-full gap-4 flex-col justify-between rounded-3xl bg-transparent border border-white/50 shadow-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/90 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                <div className="flex items-center justify-between">
                  <FaDroplet className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-blue-600 font-Outfit font-bold [text-shadow:0_1px_2px_rgba(0,0,0,0.15)]">
                    {" "}
                    HUMIDITY{" "}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-[40px] md:text-[50px] font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                    {current.humidity}
                  </span>{" "}
                  <VscPercentage className="w-6 h-6 text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]" />
                </div>
              </div>
              <div className="flex h-fit w-full gap-4 flex-col justify-between rounded-3xl bg-transparent border border-white/50 shadow-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/90 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                <div className="flex items-center justify-between gap-4">
                  <LuSun className="w-5 h-5 text-amber-600" />
                  <span className="text-sm text-amber-600 font-Outfit font-bold [text-shadow:0_1px_2px_rgba(0,0,0,0.15)]">
                    {" "}
                    UV-INDEX{" "}
                  </span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-[40px] md:text-[50px] font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                    {current.uv}
                  </span>{" "}
                </div>
              </div>
              <div className="flex h-fit w-full gap-4 flex-col justify-between rounded-3xl bg-transparent border border-white/50 shadow-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/90 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                <div className="flex items-center justify-between gap-4">
                  <WiStrongWind className="w-5 h-5 text-emerald-700" />
                  <span className="text-sm text-emerald-700 font-Outfit font-bold [text-shadow:0_1px_2px_rgba(0,0,0,0.15)]">
                    {" "}
                    WIND{" "}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-[40px] md:text-[50px] font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                    {current.wind_kph}
                  </span>{" "}
                  <span className="text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                    KM/H
                  </span>
                </div>
              </div>
              <div className="flex h-fit w-full gap-4 flex-col justify-between rounded-3xl bg-transparent border border-white/50 shadow-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-white/90 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                <div className="flex items-center justify-between gap-4">
                  <MdOutlineVisibility className="w-5 h-5 text-blue-700" />
                  <span className="text-sm text-blue-700 font-Outfit font-bold [text-shadow:0_1px_2px_rgba(0,0,0,0.15)]">
                    {" "}
                    VISIBILITY{" "}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1 ">
                  <span className="text-[40px] md:text-[50px] font-bold text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)] ">
                    {current.vis_km}
                  </span>{" "}
                  <span className="text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]">
                    KM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default HeroSection;
