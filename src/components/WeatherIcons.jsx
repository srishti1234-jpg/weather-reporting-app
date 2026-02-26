import React from 'react';

// Weather condition icons with animations
export const SunnyIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <circle cx="32" cy="32" r="12" fill="url(#sunny-gradient)" />
    <g stroke="url(#sunny-gradient)" strokeWidth="3" strokeLinecap="round">
      <line x1="32" y1="8" x2="32" y2="14" />
      <line x1="32" y1="50" x2="32" y2="56" />
      <line x1="8" y1="32" x2="14" y2="32" />
      <line x1="50" y1="32" x2="56" y2="32" />
      <line x1="15" y1="15" x2="19" y2="19" />
      <line x1="45" y1="45" x2="49" y2="49" />
      <line x1="15" y1="49" x2="19" y2="45" />
      <line x1="45" y1="19" x2="49" y2="15" />
    </g>
    <defs>
      <linearGradient id="sunny-gradient" x1="8" y1="8" x2="56" y2="56">
        <stop stopColor="#fbbf24" />
        <stop offset="1" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
  </svg>
);

export const CloudyIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <path d="M16 40C16 40 12 40 12 34C12 28 18 26 20 26C20 20 28 16 34 20C36 14 46 14 48 22C54 22 56 30 52 34C52 40 48 40 48 40H16Z" 
          fill="url(#cloudy-gradient)" opacity="0.9"/>
    <defs>
      <linearGradient id="cloudy-gradient" x1="12" y1="14" x2="56" y2="40">
        <stop stopColor="#94a3b8" />
        <stop offset="1" stopColor="#64748b" />
      </linearGradient>
    </defs>
  </svg>
);

export const PartlyCloudyIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <circle cx="24" cy="24" r="10" fill="url(#partly-sun)" />
    <path d="M20 48C20 48 16 48 16 42C16 36 22 34 24 34C24 28 32 24 38 28C40 22 50 22 52 30C58 30 60 38 56 42C56 48 52 48 52 48H20Z" 
          fill="url(#partly-cloud)" opacity="0.95"/>
    <defs>
      <linearGradient id="partly-sun" x1="14" y1="14" x2="34" y2="34">
        <stop stopColor="#fbbf24" />
        <stop offset="1" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="partly-cloud" x1="16" y1="22" x2="60" y2="48">
        <stop stopColor="#cbd5e1" />
        <stop offset="1" stopColor="#94a3b8" />
      </linearGradient>
    </defs>
  </svg>
);

export const RainIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <path d="M16 32C16 32 12 32 12 26C12 20 18 18 20 18C20 12 28 8 34 12C36 6 46 6 48 14C54 14 56 22 52 26C52 32 48 32 48 32H16Z" 
          fill="url(#rain-cloud)" />
    <g stroke="url(#rain-drop)" strokeWidth="2" strokeLinecap="round">
      <line x1="24" y1="38" x2="22" y2="46" />
      <line x1="32" y1="38" x2="30" y2="48" />
      <line x1="40" y1="38" x2="38" y2="46" />
      <line x1="28" y1="42" x2="26" y2="52" />
      <line x1="36" y1="42" x2="34" y2="52" />
    </g>
    <defs>
      <linearGradient id="rain-cloud" x1="12" y1="6" x2="56" y2="32">
        <stop stopColor="#64748b" />
        <stop offset="1" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="rain-drop" x1="22" y1="38" x2="38" y2="52">
        <stop stopColor="#22d3ee" />
        <stop offset="1" stopColor="#0891b2" />
      </linearGradient>
    </defs>
  </svg>
);

export const SnowIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <path d="M16 32C16 32 12 32 12 26C12 20 18 18 20 18C20 12 28 8 34 12C36 6 46 6 48 14C54 14 56 22 52 26C52 32 48 32 48 32H16Z" 
          fill="url(#snow-cloud)" />
    <g fill="url(#snow-flake)">
      <circle cx="24" cy="40" r="2" />
      <circle cx="32" cy="44" r="2" />
      <circle cx="40" cy="40" r="2" />
      <circle cx="28" cy="50" r="2" />
      <circle cx="36" cy="52" r="2" />
    </g>
    <defs>
      <linearGradient id="snow-cloud" x1="12" y1="6" x2="56" y2="32">
        <stop stopColor="#94a3b8" />
        <stop offset="1" stopColor="#64748b" />
      </linearGradient>
      <linearGradient id="snow-flake" x1="24" y1="40" x2="40" y2="52">
        <stop stopColor="#e2e8f0" />
        <stop offset="1" stopColor="#cbd5e1" />
      </linearGradient>
    </defs>
  </svg>
);

export const ThunderIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <path d="M16 30C16 30 12 30 12 24C12 18 18 16 20 16C20 10 28 6 34 10C36 4 46 4 48 12C54 12 56 20 52 24C52 30 48 30 48 30H16Z" 
          fill="url(#thunder-cloud)" />
    <path d="M30 32L26 42H32L28 54L40 40H32L36 32H30Z" fill="url(#thunder-bolt)" />
    <defs>
      <linearGradient id="thunder-cloud" x1="12" y1="4" x2="56" y2="30">
        <stop stopColor="#475569" />
        <stop offset="1" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="thunder-bolt" x1="26" y1="32" x2="40" y2="54">
        <stop stopColor="#fbbf24" />
        <stop offset="1" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
  </svg>
);

export const FogIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <g stroke="url(#fog-stroke)" strokeWidth="3" strokeLinecap="round">
      <line x1="12" y1="24" x2="52" y2="24" opacity="0.8" />
      <line x1="8" y1="32" x2="56" y2="32" opacity="0.9" />
      <line x1="12" y1="40" x2="52" y2="40" opacity="0.8" />
      <line x1="16" y1="48" x2="48" y2="48" opacity="0.7" />
    </g>
    <defs>
      <linearGradient id="fog-stroke" x1="8" y1="24" x2="56" y2="48">
        <stop stopColor="#94a3b8" />
        <stop offset="1" stopColor="#64748b" />
      </linearGradient>
    </defs>
  </svg>
);

export const WindIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="weather-icon-animated">
    <g stroke="url(#wind-stroke)" strokeWidth="3" strokeLinecap="round">
      <path d="M8 24H40C44 24 48 20 48 16C48 12 44 8 40 8" />
      <path d="M8 36H44C50 36 56 42 56 48C56 54 50 58 44 58" />
      <path d="M8 48H32" />
    </g>
    <defs>
      <linearGradient id="wind-stroke" x1="8" y1="8" x2="56" y2="58">
        <stop stopColor="#22d3ee" />
        <stop offset="1" stopColor="#0891b2" />
      </linearGradient>
    </defs>
  </svg>
);

// Get appropriate icon based on weather code
export const getWeatherIcon = (code, size = 64) => {
  // Weather codes based on Weatherstack API
  if (!code && code !== 0) return <PartlyCloudyIcon size={size} />;
  
  // Sunny/Clear
  if ([1000].includes(code)) return <SunnyIcon size={size} />;
  
  // Partly cloudy
  if ([1003].includes(code)) return <PartlyCloudyIcon size={size} />;
  
  // Cloudy/Overcast
  if ([1006, 1009].includes(code)) return <CloudyIcon size={size} />;
  
  // Fog/Mist
  if ([1030, 1135, 1147].includes(code)) return <FogIcon size={size} />;
  
  // Rain
  if ([1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246, 1249, 1252].includes(code)) return <RainIcon size={size} />;
  
  // Snow
  if ([1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1255, 1258, 1261, 1264].includes(code)) return <SnowIcon size={size} />;
  
  // Thunder
  if ([1087, 1273, 1276, 1279, 1282].includes(code)) return <ThunderIcon size={size} />;
  
  // Default
  return <PartlyCloudyIcon size={size} />;
};

// Marine specific icons
export const WaveIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0" />
    <path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0 4 2 6 0" />
  </svg>
);

export const TideIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M12 3v18" />
    <path d="M8 7c4-4 8 0 8 0s-4 4-8 0" />
    <path d="M8 17c4-4 8 0 8 0s-4 4-8 0" />
  </svg>
);

export const CompassIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M16 8l-4 10-4-10 4-2 4 2z" />
  </svg>
);
