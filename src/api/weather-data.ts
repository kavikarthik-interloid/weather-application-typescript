import { BASE_URL, DEFAULT_HEADERS, END_POINTS } from "../api/config";

export const getData = async (name: string) => {
  try {
    const response = await fetch(
      `${BASE_URL}/current.json?${END_POINTS(name)}`,
      {
        method: "GET",
        headers: DEFAULT_HEADERS,
      },
    );
    const listData = await response.json();
    if (!response) {
      throw new Error("Failed to fetch weather data");
    }
    return listData;
  } catch (error) {
    console.log(error, "error");
  }
};

export const searchData = async (name: string) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search.json?${END_POINTS(name)}`,
      {
        method: "GET",
        headers: DEFAULT_HEADERS,
      },
    );
    if (!response.ok) {
      throw new Error("Failed to search weather data");
    }
    const searchResponse = await response.json();
    return searchResponse;
  } catch (error) {
    console.log(error, "error");
  }
};

export const hourlyForecast = async (name: string) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast.json?${END_POINTS(name)}&days=1`,
      {
        method: "GET",
        headers: DEFAULT_HEADERS,
      },
    );
    const forecastResponse = await response.json();
    if (!response.ok) {
      throw new Error("Failed to fetch hourlyForecast weather data");
    }
    return forecastResponse;
  } catch (error) {
    console.log(error, "error");
  }
};
