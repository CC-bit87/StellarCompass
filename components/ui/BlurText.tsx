import React, { useEffect } from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSequence,
    withDelay
} from 'react-native-reanimated';

interface BlurTextProps {
    text: string;
    style?: TextStyle;
    delay?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({ text, style, delay = 0 }) => {
    const opacity = useSharedValue(0);
    const blur = useSharedValue(10); // Simulated blur via opacity/scale or just opacity for now as RN doesn't support text blur easily without native modules

    useEffect(() => {
        opacity.value = 0;
        blur.value = 10;

        opacity.value = withDelay(delay, withTiming(1, { duration: 800 }));
        // We can't easily blur text in RN without Skia, so we fade it in.
        // If we want true blur, we'd need Skia.
        // For now, a nice fade-in is a good approximation of "blurring in".
    }, [text]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            // transform: [{ scale: interpolate(opacity.value, [0, 1], [0.9, 1]) }]
        };
    });

    return (
        <Animated.Text style={[style, animatedStyle]}>
            {text}
        </Animated.Text>
    );
};
