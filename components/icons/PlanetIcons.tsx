import React from 'react';
import Svg, { Circle, Path, Ellipse, G, Defs, LinearGradient, Stop } from 'react-native-svg';

interface IconProps {
    size?: number;
    color?: string;
}

// Sun Icon - Modern circular design with rays
export const SunIcon: React.FC<IconProps> = ({ size = 24, color = '#FFD700' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="5" fill={color} />
        <Path d="M12 1v2M12 21v2M21 12h2M1 12h2M18.364 5.636l1.414 1.414M4.222 19.778l1.414 1.414M18.364 18.364l1.414-1.414M4.222 4.222l1.414-1.414"
            stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
);

// Moon Icon - Crescent with subtle details
export const MoonIcon: React.FC<IconProps> = ({ size = 24, color = '#E0E0E0' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
            fill={color} stroke={color} strokeWidth="1" />
        <Circle cx="10" cy="8" r="0.8" fill="#999" />
        <Circle cx="8" cy="12" r="0.6" fill="#999" />
        <Circle cx="11" cy="14" r="0.5" fill="#999" />
    </Svg>
);

// Mercury Icon - Small rocky planet
export const MercuryIcon: React.FC<IconProps> = ({ size = 24, color = '#A0A0A0' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="6" fill={color} />
        <Circle cx="10" cy="10" r="1.2" fill="#888" opacity="0.4" />
        <Circle cx="14" cy="13" r="0.8" fill="#888" opacity="0.4" />
        <Circle cx="11" cy="14" r="0.6" fill="#888" opacity="0.4" />
    </Svg>
);

// Venus Icon - Bright yellow-orange planet with cloud patterns
export const VenusIcon: React.FC<IconProps> = ({ size = 24, color = '#FFA500' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="6.5" fill={color} />
        <Path d="M7 10 Q 10 11, 13 10 T 17 10"
            stroke="#FFB84D" strokeWidth="1" opacity="0.6" fill="none" />
        <Path d="M6 13 Q 9 14, 12 13 T 18 13"
            stroke="#FFB84D" strokeWidth="1" opacity="0.6" fill="none" />
        <Path d="M8 15 Q 11 16, 14 15 T 16 15"
            stroke="#FFB84D" strokeWidth="0.8" opacity="0.5" fill="none" />
    </Svg>
);

// Mars Icon - Red planet
export const MarsIcon: React.FC<IconProps> = ({ size = 24, color = '#CD5C5C' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="6.5" fill={color} />
        <Circle cx="14" cy="10" r="1" fill="#A04040" opacity="0.5" />
        <Circle cx="9" cy="13" r="0.8" fill="#A04040" opacity="0.5" />
        <Path d="M8 9 Q 10 10, 12 9"
            stroke="#A04040" strokeWidth="0.8" opacity="0.4" fill="none" />
    </Svg>
);

// Jupiter Icon - Large gas giant with bands and Great Red Spot
export const JupiterIcon: React.FC<IconProps> = ({ size = 24, color = '#DAA520' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="7" fill={color} />
        <Ellipse cx="12" cy="9" rx="6.5" ry="1.2" fill="#C4941F" opacity="0.5" />
        <Ellipse cx="12" cy="12" rx="6.8" ry="1.5" fill="#B8860B" opacity="0.6" />
        <Ellipse cx="12" cy="15" rx="6.5" ry="1.2" fill="#C4941F" opacity="0.5" />
        <Ellipse cx="15" cy="13" rx="2" ry="1.5" fill="#B8522F" opacity="0.7" />
    </Svg>
);

// Saturn Icon - Planet with prominent ring system
export const SaturnIcon: React.FC<IconProps> = ({ size = 24, color = '#F4E4C1' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <G>
            {/* Ring behind */}
            <Ellipse cx="12" cy="12" rx="9" ry="3" fill="none" stroke="#D4C4A1" strokeWidth="1.2" opacity="0.4" />
            {/* Planet */}
            <Circle cx="12" cy="12" r="5.5" fill={color} />
            <Ellipse cx="12" cy="10" rx="5" ry="0.8" fill="#E4D4B1" opacity="0.4" />
            <Ellipse cx="12" cy="14" rx="5" ry="0.8" fill="#E4D4B1" opacity="0.4" />
            {/* Ring in front */}
            <Path d="M3 12 Q 7 10, 12 10 T 21 12"
                stroke="#D4C4A1" strokeWidth="1.2" fill="none" opacity="0.6" />
        </G>
    </Svg>
);

// North Star Icon - Pointed star with glow
export const NorthStarIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M12 2l1.5 7.5L21 12l-7.5 1.5L12 22l-1.5-7.5L3 12l7.5-1.5z"
            fill={color} opacity="0.9" />
        <Path d="M12 5l1 5L18 12l-5 1-1 5-1-5L6 12l5-1z"
            fill={color} />
        <Circle cx="12" cy="12" r="1.5" fill={color} />
    </Svg>
);

// ISS Satellite Icon - Space station with solar panels
export const ISSIcon: React.FC<IconProps> = ({ size = 24, color = '#E0E0E0' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {/* Solar panels */}
        <Path d="M2 8h6v8H2z" fill={color} opacity="0.6" stroke={color} strokeWidth="0.5" />
        <Path d="M16 8h6v8h-6z" fill={color} opacity="0.6" stroke={color} strokeWidth="0.5" />

        {/* Panel details */}
        <Path d="M3 9h4M3 11h4M3 13h4M3 15h4" stroke={color} strokeWidth="0.3" opacity="0.4" />
        <Path d="M17 9h4M17 11h4M17 13h4M17 15h4" stroke={color} strokeWidth="0.3" opacity="0.4" />

        {/* Main body */}
        <Path d="M9 10h6v4H9z" fill={color} />
        <Circle cx="12" cy="12" r="1.5" fill="#4A9EFF" opacity="0.8" />

        {/* Connections */}
        <Path d="M8 12h1M15 12h1" stroke={color} strokeWidth="1.5" />
    </Svg>
);

// Generic Star Icon - For famous stars like Sirius, Vega, etc.
export const GenericStarIcon: React.FC<IconProps> = ({ size = 24, color = '#FFFFFF' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="3" fill={color} opacity="0.9" />
        <Path d="M12 3v3M12 18v3M21 12h-3M6 12H3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <Path d="M17.66 6.34l-2.12 2.12M8.46 15.54l-2.12 2.12M17.66 17.66l-2.12-2.12M8.46 8.46L6.34 6.34"
            stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <Circle cx="12" cy="12" r="1" fill="#FFF" />
    </Svg>
);

// Sirius Icon - Brightest star, bluish-white with prominence
export const SiriusIcon: React.FC<IconProps> = ({ size = 24, color = '#A8D8FF' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {/* Outer glow */}
        <Circle cx="12" cy="12" r="5" fill={color} opacity="0.3" />
        <Circle cx="12" cy="12" r="3.5" fill={color} opacity="0.6" />
        <Circle cx="12" cy="12" r="2" fill="#FFFFFF" />

        {/* Star rays */}
        <Path d="M12 2v4M12 18v4M22 12h-4M6 12H2" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
        <Path d="M18.36 5.64l-2.83 2.83M8.47 15.53l-2.83 2.83M18.36 18.36l-2.83-2.83M8.47 8.47L5.64 5.64"
            stroke="#FFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    </Svg>
);

// Betelgeuse Icon - Red supergiant star
export const BetelgeuseIcon: React.FC<IconProps> = ({ size = 24, color = '#FF6B4A' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {/* Large outer glow */}
        <Circle cx="12" cy="12" r="6" fill={color} opacity="0.2" />
        <Circle cx="12" cy="12" r="4.5" fill={color} opacity="0.4" />
        <Circle cx="12" cy="12" r="3" fill={color} opacity="0.7" />
        <Circle cx="12" cy="12" r="1.5" fill="#FFE4D6" />

        {/* Subtle rays */}
        <Path d="M12 4v2M12 18v2M20 12h-2M6 12H4" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </Svg>
);

// Helper function to get the appropriate icon component
export const getPlanetIcon = (name: string) => {
    const iconMap: { [key: string]: React.FC<IconProps> } = {
        // Planets
        'Sun': SunIcon,
        'Moon': MoonIcon,
        'Mercury': MercuryIcon,
        'Venus': VenusIcon,
        'Mars': MarsIcon,
        'Jupiter': JupiterIcon,
        'Saturn': SaturnIcon,

        // Navigation stars
        'North Star': NorthStarIcon,
        'Polaris': NorthStarIcon,

        // Satellites
        'ISS': ISSIcon,
        'International Space Station': ISSIcon,

        // Famous bright stars
        'Sirius': SiriusIcon,
        'Betelgeuse': BetelgeuseIcon,
        'Rigel': GenericStarIcon,
        'Vega': GenericStarIcon,
        'Arcturus': GenericStarIcon,
        'Antares': GenericStarIcon,
        'Aldebaran': GenericStarIcon,
        'Spica': GenericStarIcon,
        'Altair': GenericStarIcon,
        'Deneb': GenericStarIcon,
        'Procyon': GenericStarIcon,
    };

    return iconMap[name] || GenericStarIcon;
};
