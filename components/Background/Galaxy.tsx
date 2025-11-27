import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Generate random stars
const generateStars = (count: number) => {
    const stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            id: i,
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.5 + 0.3,
            duration: Math.random() * 3000 + 2000,
        });
    }
    return stars;
};

export default function Galaxy() {
    const stars = useRef(generateStars(50)).current; // Use useRef for stable reference
    const animatedValues = useRef(stars.map(() => new Animated.Value(0))).current;

    useEffect(() => {
        const animations = animatedValues.map((animValue, index) => {
            const star = stars[index];
            if (!star) return null;

            return Animated.loop(
                Animated.sequence([
                    Animated.timing(animValue, {
                        toValue: 1,
                        duration: star.duration,
                        useNativeDriver: false,
                    }),
                    Animated.timing(animValue, {
                        toValue: 0,
                        duration: star.duration,
                        useNativeDriver: false,
                    }),
                ])
            );
        }).filter(Boolean); // Remove null values

        animations.forEach(anim => anim && anim.start());

        return () => {
            animations.forEach(anim => anim && anim.stop());
        };
    }, []);

    return (
        <View style={styles.container}>
            {/* Deep space gradient background */}
            <View style={styles.spaceBackground} />

            {/* Stars */}
            {stars.map((star, index) => {
                const opacity = animatedValues[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [star.opacity * 0.3, star.opacity],
                });

                return (
                    <Animated.View
                        key={star.id}
                        style={[
                            styles.star,
                            {
                                left: star.x,
                                top: star.y,
                                width: star.size,
                                height: star.size,
                                opacity,
                            },
                        ]}
                    />
                );
            })}

            {/* Nebula effects */}
            <View style={[styles.nebula, styles.nebula1]} />
            <View style={[styles.nebula, styles.nebula2]} />
            <View style={[styles.nebula, styles.nebula3]} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
        backgroundColor: '#000000',
    },
    spaceBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a0a1a',
    },
    star: {
        position: 'absolute',
        backgroundColor: '#ffffff',
        borderRadius: 10,
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
    },
    nebula: {
        position: 'absolute',
        borderRadius: 1000,
        opacity: 0.15,
    },
    nebula1: {
        width: 400,
        height: 400,
        backgroundColor: '#8B5CF6',
        top: '10%',
        left: '-10%',
    },
    nebula2: {
        width: 500,
        height: 500,
        backgroundColor: '#EC4899',
        bottom: '5%',
        right: '-15%',
    },
    nebula3: {
        width: 350,
        height: 350,
        backgroundColor: '#3B82F6',
        top: '40%',
        right: '10%',
    },
});
