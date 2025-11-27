import { useState, useEffect } from 'react';
import { DeviceMotion } from 'expo-sensors';
import * as Location from 'expo-location';
import { Platform } from 'react-native';

export interface SensorData {
  heading: number;
  pitch: number;
  location: Location.LocationObject | null;
  errorMsg: string | null;
}

export const useSensors = (): SensorData => {
  const [heading, setHeading] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let locationSub: Location.LocationSubscription | null = null;
    let motionSub: any = null;

    const setupSensors = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);

      locationSub = await Location.watchHeadingAsync((obj) => {
        const newHeading = obj.trueHeading || obj.magHeading;
        setHeading(newHeading);
      });

      DeviceMotion.setUpdateInterval(16);
      motionSub = DeviceMotion.addListener((data) => {
        if (data.rotation) {
          const { beta } = data.rotation;

          if (beta !== null && beta !== undefined) {
            let pitchDeg = beta * (180 / Math.PI);

            if (pitchDeg > 90) pitchDeg = 180 - pitchDeg;
            if (pitchDeg < -90) pitchDeg = -180 - pitchDeg;

            setPitch(pitchDeg);
          }
        }
      });
    };

    setupSensors();

    return () => {
      if (locationSub) locationSub.remove();
      if (motionSub) motionSub.remove();
    };
  }, []);

  return { heading, pitch, location, errorMsg };
};
