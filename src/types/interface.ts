interface Location {
  name: string;
  country: string;
  lat: number;
  lon: number;
  localtime: string;
  region: string;
  tz_id: string;
}

interface Current {
  condition: Condition;
  feelslike_c: number;
  humidity: number;
  temp_c: number;
  uv: number;
  vis_km: number;
  wind_kph: number;
}

interface Condition {
  text: string;
  icon: string;
  code: number;
}
interface Forecast {
  forecastday: [Forecastday];
}
interface Forecastday {
  hour: [Hour];
}

export interface Hour {
  condition: Condition;
  temp_c: number;
}

export interface Data {
  location: Location;
  current: Current;
  forecast: Forecast;
}
