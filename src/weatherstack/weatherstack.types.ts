export interface WeatherstackCurrent {
  observation_time: string;
  temperature: number;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  pressure: number;
  precip: number;
  humidity: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
  visibility: number;
  is_day: 'yes' | 'no';
}

export interface WeatherstackLocation {
  lat: string;
  lon: string;
}

export interface WeatherstackResponse {
  location: WeatherstackLocation;
  current: WeatherstackCurrent;

  error?: { code: number; type: string; info: string };
}

export interface WeatherstackResult {
  current: WeatherstackCurrent;
  lat: number;
  lon: number;
}
