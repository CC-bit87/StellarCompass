import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function PrismaticBurst() {
    return (
        <View style={styles.container}>
            {/* Radial burst effect using multiple gradients */}
            <LinearGradient
                colors={['#1a0033', '#0d001a', '#000000']}
                style={StyleSheet.absoluteFill}
            />

            {/* Purple burst */}
            <View style={[styles.burst, { top: '20%', left: '10%' }]}>
                <LinearGradient
                    colors={['rgba(138, 43, 226, 0.4)', 'transparent']}
                    style={styles.gradient}
                    start={{ x: 0.5, y: 0.5 }}
                    end={{ x: 1, y: 1 }}
                />
            </View>

            {/* Blue burst */}
            <View style={[styles.burst, { top: '60%', right: '15%' }]}>
                <LinearGradient
                    colors={['rgba(65, 105, 225, 0.3)', 'transparent']}
                    style={styles.gradient}
                    start={{ x: 0.5, y: 0.5 }}
                    end={{ x: 1, y: 1 }}
                />
            </View>

            {/* Pink burst */}
            <View style={[styles.burst, { top: '40%', right: '30%' }]}>
                <LinearGradient
                    colors={['rgba(255, 20, 147, 0.25)', 'transparent']}
                    style={styles.gradient}
                    start={{ x: 0.5, y: 0.5 }}
                    end={{ x: 1, y: 1 }}
                />
            </View>

            {/* Cyan burst */}
            <View style={[styles.burst, { bottom: '25%', left: '25%' }]}>
                <LinearGradient
                    colors={['rgba(0, 191, 255, 0.2)', 'transparent']}
                    style={styles.gradient}
                    start={{ x: 0.5, y: 0.5 }}
                    end={{ x: 1, y: 1 }}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
        backgroundColor: '#000000',
    },
    burst: {
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: 200,
    },
    gradient: {
        width: '100%',
        height: '100%',
        borderRadius: 200,
    },
});
