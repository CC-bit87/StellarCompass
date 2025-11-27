import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface LiquidEtherProps {
    colors?: string[];
}

export default function LiquidEther({ colors = ['#5227FF', '#FF9FFC', '#B19EEF'] }: LiquidEtherProps) {
    const animatedValue1 = useRef(new Animated.Value(0)).current;
    const animatedValue2 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Opacity animation for layer 1
        const animation1 = Animated.loop(
            Animated.sequence([
                Animated.timing(animatedValue1, {
                    toValue: 1,
                    duration: 5000,
                    useNativeDriver: false,
                }),
                Animated.timing(animatedValue1, {
                    toValue: 0,
                    duration: 5000,
                    useNativeDriver: false,
                }),
            ])
        );

        // Opacity animation for layer 2
        const animation2 = Animated.loop(
            Animated.sequence([
                Animated.timing(animatedValue2, {
                    toValue: 1,
                    duration: 6000,
                    useNativeDriver: false,
                }),
                Animated.timing(animatedValue2, {
                    toValue: 0,
                    duration: 6000,
                    useNativeDriver: false,
                }),
            ])
        );

        animation1.start();
        animation2.start();

        return () => {
            animation1.stop();
            animation2.stop();
        };
    }, []);

    const opacity1 = animatedValue1.interpolate({
        inputRange: [0, 1],
        outputRange: [0.5, 0.9],
    });

    const opacity2 = animatedValue2.interpolate({
        inputRange: [0, 1],
        outputRange: [0.9, 0.5],
    });

    return (
        <View style={styles.container}>
            {/* Layer 1 */}
            <Animated.View style={[styles.layer, { opacity: opacity1 }]}>
                <LinearGradient
                    colors={[colors[0], colors[1]]}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0, y: 1 }}
                    end={{ x: 1, y: 0 }}
                />
            </Animated.View>

            {/* Layer 2 */}
            <Animated.View style={[styles.layer, { opacity: opacity2 }]}>
                <LinearGradient
                    colors={[colors[1], colors[2]]}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 1, y: 1 }}
                    end={{ x: 0, y: 0 }}
                />
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
        backgroundColor: '#060010',
    },
    layer: {
        ...StyleSheet.absoluteFillObject,
    },
});
