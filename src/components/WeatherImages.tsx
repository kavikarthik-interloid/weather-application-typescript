import Blizzard from "../assets/blizzard.jpg";
import BlowingSnow from "../assets/blowing-snow.jpg";
import BlowingDust from "../assets/blowing-dust.jpg";
import cloudly from "../assets/cloudly.jpg";
import Clear from "../assets/clear.jpg";
import DustHaze from "../assets/dust-haze.jpg";
import Dust from "../assets/dust.webp";
import DustyStorm from "../assets/dusty-storm.jpg";
import Fog from "../assets/fog.jpg";
import FreezingDrizzle from "../assets/freezing-drizzle.jpg";
import FreezingFog from "../assets/freezing-fog.jpg";
import Haze from "../assets/haze.jpg";
import HeavyFreezingDrizzle from "../assets/heavy-freezing-drizzle.jpg";
import HeavyRainAtTimes from "../assets/heavy-rain-at-times.jpg";
import HeavyRain from "../assets/heavy-rain.jpg";
import HeavySnow from "../assets/heavy-snow.jpg";
import IcePellets from "../assets/ice-pellets.jpg";
import LightDrizzle from "../assets/light-drizzle.jpg";
import LightFreezingRain from "../assets/light-freezing-rain.jpg";
import LightRainShower from "../assets/light-rain-shower.jpg";
import LightRain from "../assets/light-rain.jpg";
import LightShowersOfIcePellets from "../assets/light-showers-of-ice-pellets.jpg";
import LightSleetShowers from "../assets/light-sleet-showers.jpg";
import LightSleet from "../assets/light-sleet.jpg";
import LightSnowShowers from "../assets/light-snow-showers.jpg";
import LightSnow from "../assets/light-snow.jpg";
import Mist from "../assets/mist.jpg";
import ModerateOrHeavyFreezingRain from "../assets/moderate-or-heavy-freezing-rain.jpg";
import ModerateOrHeavyRainShower from "../assets/moderate-or-heavy-rain-shower.jpg";
import ModerateOrHeavyRainWithThunder from "../assets/moderate-or-heavy-rain-with-thunder.jpg";
import ModerateOrHeavyShowersOfIcePellets from "../assets/moderate-or-heavy-showers-of-ice-pellets.jpg";
import ModerateOrHeavySleetShowers from "../assets/moderate-or-heavy-sleet-showers.jpg";
import ModerateOrHeavySleet from "../assets/moderate-or-heavy-sleet.jpg";
import ModerateOrHeavySnowShowers from "../assets/moderate-or-heavy-snow-showers.jpg";
import ModerateOrHeavySnowWithThunder from "../assets/moderate-or-heavy-snow-with-thunder.jpg";
import ModerateRainAtTimes from "../assets/moderate-rain-at-times.jpg";
import ModerateRain from "../assets/moderate-rain.jpg";
import ModerateSnow from "../assets/moderate-snow.jpg";
import Overcast from "../assets/overcast-.jpg";
import PartlyCloud from "../assets/partly-cloud.jpg";
import PatchyFreezingDrizzlePossible from "../assets/patchy-freezing-drizzle-possible.jpg";
import PatchyHeavySnow from "../assets/patchy-heavy-snow.jpg";
import PatchyLightDrizzle from "../assets/patchy-light-drizzle.jpg";
import PatchyLightRainWithThunder from "../assets/patchy-light-rain-with-thunder.jpg";
import patchyRainNearby from "../assets/patchyRainNearby.jpg";
import PatchyLightRain from "../assets/patchy-light-rain.jpg";
import PatchyLightSnowWithThunderWeather from "../assets/patchy-light-snow-with-thunder-weather.jpeg";
import PatchyLightSnow from "../assets/patchy-light-snow.jpg";
import PatchyModerateSnow from "../assets/patchy-moderate-snow.jpg";
import PatchyRainPossible from "../assets/patchy-rain-possible.jpg";
import PatchySletPossible from "../assets/patchy-sleet-possible.jpg";
import PatchySnowPossible from "../assets/patchy-snow-possible.jpg";
import SaharanDust from "../assets/saharan-dust.jpg";
import Sandstorm from "../assets/sandstorm.jpg";
import SevereSandstorm from "../assets/severe-sandstorm.jpg";
import SevereSmog from "../assets/severe-smog.jpg";
import Smog from "../assets/smog.jpg";
import Smoke from "../assets/smoke.webp";
import StormHaze from "../assets/storm-haze.jpg";
import Sunny from "../assets/sunny.jpg";
import ThunderyOutbreaksPossible from "../assets/thundery-outbreaks-possible.jpg";
import TorrentialRainShower from "../assets/torrential-rain-shower.jpg";
import type { Data } from "../types/interface";

export const conditionImages: Record<string, string> = {
  Sunny: Sunny,
  Clear: Clear,
  "Partly cloudy": PartlyCloud,
  "Partly Cloudy": PartlyCloud,
  Cloudy: cloudly,
  Overcast: Overcast,
  Mist: Mist,
  Fog: Fog,
  "Freezing fog": FreezingFog,
  Haze: Haze,
  "Dust haze": DustHaze,
  "Storm haze": StormHaze,
  Smog: Smog,
  "Severe smog": SevereSmog,
  Smoke: Smoke,
  "Blowing snow": BlowingSnow,
  Blizzard: Blizzard,
  "Blowing dust": BlowingDust,
  Dust: Dust,
  "Dusty storm": DustyStorm,
  "Saharan dust": SaharanDust,
  Sandstorm: Sandstorm,
  "Severe sandstorm": SevereSandstorm,
  "Patchy light drizzle": PatchyLightDrizzle,
  "Light drizzle": LightDrizzle,
  "Freezing drizzle": FreezingDrizzle,
  "Heavy freezing drizzle": HeavyFreezingDrizzle,
  "Patchy freezing drizzle possible": PatchyFreezingDrizzlePossible,
  "Patchy rain possible": PatchyRainPossible,
  "Patchy light rain": PatchyLightRain,
  "Patchy rain nearby": patchyRainNearby,
  "Light rain": LightRain,
  "Moderate rain": ModerateRain,
  "Moderate rain at times": ModerateRainAtTimes,
  "Heavy rain": HeavyRain,
  "Heavy rain at times": HeavyRainAtTimes,
  "Light rain shower": LightRainShower,
  "Moderate or heavy rain shower": ModerateOrHeavyRainShower,
  "Torrential rain shower": TorrentialRainShower,
  "Light freezing rain": LightFreezingRain,
  "Moderate or heavy freezing rain": ModerateOrHeavyFreezingRain,
  "Patchy light rain with thunder": PatchyLightRainWithThunder,
  "Patchy light rain in area with thunder": PatchyLightRainWithThunder,
  "Moderate or heavy rain with thunder": ModerateOrHeavyRainWithThunder,
  "Thundery outbreaks possible": ThunderyOutbreaksPossible,
  "Thundery outbreaks in nearby": ThunderyOutbreaksPossible,
  "Patchy snow possible": PatchySnowPossible,
  "Patchy light snow": PatchyLightSnow,
  "Light snow": LightSnow,
  "Patchy moderate snow": PatchyModerateSnow,
  "Moderate snow": ModerateSnow,
  "Patchy heavy snow": PatchyHeavySnow,
  "Heavy snow": HeavySnow,
  "Light snow showers": LightSnowShowers,
  "Moderate or heavy snow showers": ModerateOrHeavySnowShowers,
  "Patchy light snow with thunder": PatchyLightSnowWithThunderWeather,
  "Moderate or heavy snow with thunder": ModerateOrHeavySnowWithThunder,
  "Patchy sleet possible": PatchySletPossible,
  "Light sleet": LightSleet,
  "Moderate or heavy sleet": ModerateOrHeavySleet,
  "Light sleet showers": LightSleetShowers,
  "Moderate or heavy sleet showers": ModerateOrHeavySleetShowers,
  "Ice pellets": IcePellets,
  "Light showers of ice pellets": LightShowersOfIcePellets,
  "Moderate or heavy showers of ice pellets":
    ModerateOrHeavyShowersOfIcePellets,
};

const WeatherImages = (current: Data) => {
  const currentcondition = current && current.current.condition.text;

  return <img src={conditionImages[currentcondition]} alt={currentcondition} />;
};

export default WeatherImages;
