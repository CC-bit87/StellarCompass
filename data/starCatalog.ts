// Star catalog with famous bright stars
export interface Star {
    name: string;
    ra: number; // Right Ascension in hours
    dec: number; // Declination in degrees
    magnitude: number; // Apparent magnitude (brightness)
    constellation: string;
}

export const FAMOUS_STARS: Star[] = [
    { name: 'Sirius', ra: 6.75, dec: -16.72, magnitude: -1.46, constellation: 'Canis Major' },
    { name: 'Betelgeuse', ra: 5.92, dec: 7.41, magnitude: 0.42, constellation: 'Orion' },
    { name: 'Rigel', ra: 5.24, dec: -8.20, magnitude: 0.13, constellation: 'Orion' },
    { name: 'Vega', ra: 18.62, dec: 38.78, magnitude: 0.03, constellation: 'Lyra' },
    { name: 'Arcturus', ra: 14.26, dec: 19.18, magnitude: -0.05, constellation: 'Boötes' },
    { name: 'Polaris', ra: 2.53, dec: 89.26, magnitude: 1.98, constellation: 'Ursa Minor' },
    { name: 'Antares', ra: 16.49, dec: -26.43, magnitude: 1.06, constellation: 'Scorpius' },
    { name: 'Aldebaran', ra: 4.60, dec: 16.51, magnitude: 0.85, constellation: 'Taurus' },
    { name: 'Spica', ra: 13.42, dec: -11.16, magnitude: 0.98, constellation: 'Virgo' },
    { name: 'Altair', ra: 19.85, dec: 8.87, magnitude: 0.77, constellation: 'Aquila' },
    { name: 'Deneb', ra: 20.69, dec: 45.28, magnitude: 1.25, constellation: 'Cygnus' },
    { name: 'Procyon', ra: 7.66, dec: 5.23, magnitude: 0.34, constellation: 'Canis Minor' },
];

export interface SearchableObject {
    id: string;
    name: string;
    type: 'star' | 'satellite' | 'planet' | 'moon';
    data?: any;
}

export const SEARCHABLE_OBJECTS: SearchableObject[] = [
    { id: 'iss', name: 'International Space Station (ISS)', type: 'satellite' },
    ...FAMOUS_STARS.map(star => ({
        id: star.name.toLowerCase(),
        name: star.name,
        type: 'star' as const,
        data: star
    }))
];
