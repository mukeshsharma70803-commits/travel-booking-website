import React, { useState, useEffect, useCallback } from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  Snowflake,
  Wind,
  Droplets,
  Thermometer,
  RefreshCw,
  Radio,
  AlertCircle
} from 'lucide-react';

interface LiveWeatherWidgetProps {
  city: string;
  country?: string;
  coordinates?: string;
}

interface CurrentWeatherData {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  updatedAt: string;
}

interface WeatherConditionMeta {
  condition: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  bgGradient: string;
  travelTip: string;
}

// Parses string like "27.1751° N, 78.0421° E" or "8.3405° S, 115.0920° E"
function parseCoordinates(coordStr?: string): { lat: number; lng: number } | null {
  if (!coordStr) return null;
  const match = coordStr.match(/([\d.]+)\s*°?\s*([NSns])?[,\s]+([\d.]+)\s*°?\s*([EWew])?/);
  if (!match) return null;
  let lat = parseFloat(match[1]);
  if (match[2] && match[2].toUpperCase() === 'S') lat = -lat;
  let lng = parseFloat(match[3]);
  if (match[4] && match[4].toUpperCase() === 'W') lng = -lng;
  if (isNaN(lat) || isNaN(lng)) return null;
  return { lat, lng };
}

// Clean multi-city strings like "Manali & Shimla" -> "Manali"
function getPrimaryCity(city: string): string {
  if (!city) return '';
  return city.split(/[&,·/]/)[0].trim();
}

function getWeatherMeta(code: number, tempC: number): WeatherConditionMeta {
  if (code === 0) {
    return {
      condition: 'Clear Sky',
      icon: Sun,
      accentColor: 'text-amber-500',
      bgGradient: 'from-amber-500/10 via-sky-500/5 to-white',
      travelTip: tempC >= 32 ? 'High sunshine; carry UV sunscreen, sunglasses & stay well hydrated.' : 'Crisp, clear skies ideal for monument exploration & photography.'
    };
  }
  if (code === 1) {
    return {
      condition: 'Mainly Clear',
      icon: CloudSun,
      accentColor: 'text-amber-500',
      bgGradient: 'from-amber-500/10 via-sky-500/5 to-white',
      travelTip: 'Pleasant sightseeing conditions with mild natural sunlight.'
    };
  }
  if (code === 2) {
    return {
      condition: 'Partly Cloudy',
      icon: CloudSun,
      accentColor: 'text-sky-600',
      bgGradient: 'from-sky-500/10 via-slate-500/5 to-white',
      travelTip: 'Comfortable mild breezes; great for heritage walking tours.'
    };
  }
  if (code === 3) {
    return {
      condition: 'Overcast',
      icon: Cloud,
      accentColor: 'text-slate-600',
      bgGradient: 'from-slate-600/10 via-slate-400/5 to-white',
      travelTip: 'Cool shaded atmosphere; pleasant for day excursions without glare.'
    };
  }
  if (code === 45 || code === 48) {
    return {
      condition: 'Misty / Foggy',
      icon: CloudFog,
      accentColor: 'text-slate-500',
      bgGradient: 'from-slate-500/15 via-slate-300/5 to-white',
      travelTip: 'Scenic valley mist; mountain highway drivers are advised to keep low beams on.'
    };
  }
  if (code >= 51 && code <= 57) {
    return {
      condition: 'Light Drizzle',
      icon: CloudDrizzle,
      accentColor: 'text-blue-500',
      bgGradient: 'from-blue-500/10 via-sky-500/5 to-white',
      travelTip: 'Occasional light drizzle; carrying a compact folding umbrella is advised.'
    };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      condition: 'Rain Showers',
      icon: CloudRain,
      accentColor: 'text-blue-600',
      bgGradient: 'from-blue-600/15 via-indigo-500/5 to-white',
      travelTip: 'Active rainfall; keep a waterproof jacket and rain-cover handy for bags.'
    };
  }
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return {
      condition: 'Snowfall',
      icon: Snowflake,
      accentColor: 'text-cyan-500',
      bgGradient: 'from-cyan-500/15 via-blue-500/5 to-white',
      travelTip: 'Alpine snow conditions; layered thermal wear and snow boots are recommended.'
    };
  }
  if (code >= 95) {
    return {
      condition: 'Thunderstorm',
      icon: CloudLightning,
      accentColor: 'text-purple-600',
      bgGradient: 'from-purple-600/15 via-amber-600/5 to-white',
      travelTip: 'Thunderstorm activity; indoor heritage museums recommended until clear.'
    };
  }
  return {
    condition: 'Pleasant Weather',
    icon: CloudSun,
    accentColor: 'text-sky-600',
    bgGradient: 'from-sky-500/10 via-slate-500/5 to-white',
    travelTip: 'Standard travel climate; enjoy your regional tour itinerary.'
  };
}

export const LiveWeatherWidget: React.FC<LiveWeatherWidgetProps> = ({
  city,
  country,
  coordinates
}) => {
  const [weather, setWeather] = useState<CurrentWeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFahrenheit, setIsFahrenheit] = useState<boolean>(false);

  const fetchWeather = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let lat: number | null = null;
      let lng: number | null = null;

      // 1. First priority: try parsing exact destination coordinates
      const parsed = parseCoordinates(coordinates);
      if (parsed) {
        lat = parsed.lat;
        lng = parsed.lng;
      } else {
        // 2. Second priority: geocode via Open-Meteo Geocoding API
        const queryCity = getPrimaryCity(city);
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(queryCity)}&count=1&language=en&format=json`
        );
        if (!geoRes.ok) throw new Error('Geocoding service unavailable');
        const geoData = await geoRes.json();
        if (geoData.results && geoData.results.length > 0) {
          lat = geoData.results[0].latitude;
          lng = geoData.results[0].longitude;
        } else {
          throw new Error(`Location coordinates not found for "${city}"`);
        }
      }

      // 3. Fetch live weather forecast from Open-Meteo Public Meteorological API
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`
      );

      if (!weatherRes.ok) {
        throw new Error('Weather forecast service returned an error');
      }

      const weatherData = await weatherRes.json();
      const current = weatherData.current;

      if (!current) {
        throw new Error('Invalid weather data structure');
      }

      setWeather({
        temperature: Math.round(current.temperature_2m),
        apparentTemperature: Math.round(current.apparent_temperature),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m * 10) / 10,
        weatherCode: current.weather_code,
        updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError(err instanceof Error ? err.message : 'Unable to load live weather');
    } finally {
      setLoading(false);
    }
  }, [city, coordinates]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const toFahrenheit = (c: number) => Math.round((c * 9) / 5 + 32);

  const displayTemp = (tempC: number) =>
    isFahrenheit ? `${toFahrenheit(tempC)}°F` : `${tempC}°C`;

  const meta = weather ? getWeatherMeta(weather.weatherCode, weather.temperature) : null;
  const WeatherIcon = meta ? meta.icon : CloudSun;

  return (
    <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs transition-all duration-300">
      
      {/* Top Header Bar */}
      <div className="px-5 py-3.5 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-[#ea580c]" />
            <span>Live Destination Weather</span>
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            • {city}{country ? `, ${country}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Temperature unit switch */}
          {weather && (
            <button
              onClick={() => setIsFahrenheit(!isFahrenheit)}
              className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Switch between Celsius and Fahrenheit"
            >
              °C / °F
            </button>
          )}

          {/* Refresh Button */}
          <button
            onClick={fetchWeather}
            disabled={loading}
            className="p-1 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 transition-colors cursor-pointer disabled:opacity-40"
            title="Refresh current weather data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Widget Body */}
      <div className={`p-5 bg-gradient-to-br ${meta ? meta.bgGradient : 'from-slate-50 to-white'}`}>
        {loading && !weather ? (
          <div className="py-6 flex flex-col items-center justify-center gap-2 text-slate-400">
            <RefreshCw className="w-6 h-6 animate-spin text-[#ea580c]" />
            <span className="text-xs font-semibold">Connecting to meteorological satellite...</span>
          </div>
        ) : error && !weather ? (
          <div className="py-4 flex items-center justify-between text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-2xl px-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={fetchWeather}
              className="px-3 py-1 bg-white border border-rose-300 rounded-xl font-bold text-[11px] text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : weather && meta ? (
          <div className="space-y-4">
            
            {/* Main Row: Big Temp + Condition Icon */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3.5 rounded-2xl bg-white shadow-xs border border-slate-200/80 ${meta.accentColor}`}>
                  <WeatherIcon className="w-9 h-9" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-mono">
                      {displayTemp(weather.temperature)}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Feels like {displayTemp(weather.apparentTemperature)}
                    </span>
                  </div>
                  <strong className="text-sm font-bold text-slate-800 block mt-0.5">
                    {meta.condition}
                  </strong>
                </div>
              </div>

              {/* Humidity & Wind Speed Quick Chips */}
              <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
                <div className="px-3 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Droplets className="w-3.5 h-3.5 text-blue-500" />
                  <span>{weather.humidity}% Humidity</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Wind className="w-3.5 h-3.5 text-teal-600" />
                  <span>{weather.windSpeed} km/h Wind</span>
                </div>
              </div>
            </div>

            {/* Travel Advice Banner based on current weather */}
            <div className="p-3 bg-white/80 backdrop-blur-xs rounded-2xl border border-slate-200/80 flex items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-[#ea580c] shrink-0" />
                <span className="text-slate-700 font-medium">
                  <strong>Travel Advisory:</strong> {meta.travelTip}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono shrink-0">
                Updated {weather.updatedAt}
              </span>
            </div>

          </div>
        ) : null}
      </div>

    </div>
  );
};
