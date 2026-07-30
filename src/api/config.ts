export const BASE_URL =  "https://api.weatherapi.com/v1/"

export const DEFAULT_HEADERS = {
          "content-type": "application/json",
          Accept: "application/json",
        }

export const END_POINTS = (name: string) => `q=${name}&key=23766dd7a0624a318ee73707262107%20`