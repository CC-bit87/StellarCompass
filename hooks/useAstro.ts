import { useState, useEffect } from 'react';
import * as Astronomy from 'astronomy-engine';
import * as Location from 'expo-location';

export interface CelestialBody {
    name: string;
    azimuth: number; // 0-360
    elevation: number; // -90 to 90
    distance: number; // AU or km
    type: 'star' | 'planet' | 'moon' | 'satellite' | 'sun';
    rotation?: string; // Rotation period
    mass?: string; // Mass
    age?: string; // Age
    highlighted?: boolean; // For search results
}

interface CustomObject {
    name: string;
    ra?: number; // Right Ascension in hours
    dec?: number; // Declination in degrees
    type: 'star' | 'satellite';
}

export const useAstro = (location: Location.LocationObject | null, customObjects: CustomObject[] = []) => {
    const [bodies, setBodies] = useState<CelestialBody[]>([]);

    useEffect(() => {
        if (!location) return;

        const calculatePositions = () => {
            const date = new Date();
            const observer = new Astronomy.Observer(
                location.coords.latitude,
                location.coords.longitude,
                location.coords.altitude || 0
            );

            const targets = [
                { name: 'Sun', body: Astronomy.Body.Sun, type: 'sun' },
                { name: 'Moon', body: Astronomy.Body.Moon, type: 'moon' },
                { name: 'Mercury', body: Astronomy.Body.Mercury, type: 'planet' },
                { name: 'Venus', body: Astronomy.Body.Venus, type: 'planet' },
                { name: 'Mars', body: Astronomy.Body.Mars, type: 'planet' },
                { name: 'Jupiter', body: Astronomy.Body.Jupiter, type: 'planet' },
                { name: 'Saturn', body: Astronomy.Body.Saturn, type: 'planet' },
            ];

            // Static data for celestial bodies
            const getBodyData = (name: string) => {
                const data: { [key: string]: { rotation: string; mass: string; age: string } } = {
                    'Sun': { rotation: '27 days', mass: '1.989 × 10³⁰ kg', age: '4.6 billion years' },
                    'Moon': { rotation: '27.3 days', mass: '7.342 × 10²² kg', age: '4.5 billion years' },
                    'Mercury': { rotation: '58.6 days', mass: '3.285 × 10²³ kg', age: '4.5 billion years' },
                    'Venus': { rotation: '243 days', mass: '4.867 × 10²⁴ kg', age: '4.5 billion years' },
                    'Mars': { rotation: '24.6 hours', mass: '6.39 × 10²³ kg', age: '4.6 billion years' },
                    'Jupiter': { rotation: '9.9 hours', mass: '1.898 × 10²⁷ kg', age: '4.6 billion years' },
                    'Saturn': { rotation: '10.7 hours', mass: '5.683 × 10²⁶ kg', age: '4.5 billion years' },
                };
                return data[name] || { rotation: 'Unknown', mass: 'Unknown', age: 'Unknown' };
            };

            const newBodies: CelestialBody[] = targets.map(target => {
                const equ_2000 = Astronomy.Equator(target.body, date, observer, true, true);
                const hor = Astronomy.Horizon(date, observer, equ_2000.ra, equ_2000.dec, 'normal');

                // Convert Moon distance from AU to km
                let distance = equ_2000.dist;
                if (target.type === 'moon') {
                    distance = equ_2000.dist * 149597870.7; // AU to km
                }

                const bodyData = getBodyData(target.name);

                return {
                    name: target.name,
                    azimuth: hor.azimuth,
                    elevation: hor.altitude,
                    distance: distance,
                    type: target.type as any,
                    rotation: bodyData.rotation,
                    mass: bodyData.mass,
                    age: bodyData.age,
                };
            });

            // Add North Star (Approximate)
            newBodies.push({
                name: 'North Star',
                azimuth: 0, // True North
                elevation: location.coords.latitude,
                distance: 433.8 * 63241, // Light years to AU approx
                type: 'star',
            });

            // Add custom objects from search
            customObjects.forEach(obj => {
                if (obj.type === 'star' && obj.ra !== undefined && obj.dec !== undefined) {
                    // Convert RA/Dec to horizontal coordinates
                    const hor = Astronomy.Horizon(date, observer, obj.ra, obj.dec, 'normal');

                    newBodies.push({
                        name: obj.name,
                        azimuth: hor.azimuth,
                        elevation: hor.altitude,
                        distance: 1.0, // Default distance
                        type: 'star',
                        highlighted: true,
                    });
                } else if (obj.type === 'satellite' && (obj.name === 'ISS' || obj.name.includes('ISS'))) {
                    // Simplified ISS approximation (moves in orbit)
                    // Real implementation would use TLE data
                    newBodies.push({
                        name: obj.name,
                        azimuth: 180, // Placeholder
                        elevation: 45, // Placeholder
                        distance: 408, // km - typical ISS altitude
                        type: 'satellite',
                        highlighted: true,
                    });
                }
            });

            setBodies(newBodies);
        };

        calculatePositions();
        const interval = setInterval(calculatePositions, 10000); // Update every 10s

        return () => clearInterval(interval);
    }, [location, customObjects]);

    return { bodies };
};
