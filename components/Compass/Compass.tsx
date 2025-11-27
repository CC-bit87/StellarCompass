import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { getPlanetIcon } from '../icons/PlanetIcons';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import { Colors } from '../../constants/Colors';

const { width } = Dimensions.get('window');
const VISIBLE_DEGREES = 120; // Increased from 90 to give more spacing
const PIXELS_PER_DEGREE = (width / VISIBLE_DEGREES) * 3; // 3x spacing to reduce overlap!

interface CompassProps {
    heading: number;
    markers?: { label: string; degree: number; type: string }[];
    onMarkerPress?: (label: string) => void;
}

export const Compass: React.FC<CompassProps> = ({ heading, markers = [], onMarkerPress }) => {
    const offset = useSharedValue(0);

    useEffect(() => {
        const currentHeading = -offset.value / PIXELS_PER_DEGREE;
        const diff = heading - currentHeading;
        const k = Math.round(diff / 360);
        const targetHeading = heading - (k * 360);

        offset.value = withSpring(-targetHeading * PIXELS_PER_DEGREE, {
            damping: 20,
            stiffness: 90,
            mass: 0.5,
        });
    }, [heading]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: offset.value }],
        };
    });

    const renderTicks = () => {
        const ticks = [];
        for (let cycle = -1; cycle <= 1; cycle++) {
            for (let i = 0; i <= 360; i += 5) {
                const degree = i + (cycle * 360);
                const isCardinal = i % 90 === 0;
                const isMajor = i % 10 === 0;

                let label = '';
                if (isCardinal) {
                    if (i === 0 || i === 360) label = 'N';
                    else if (i === 90) label = 'E';
                    else if (i === 180) label = 'S';
                    else if (i === 270) label = 'W';
                }

                ticks.push(
                    <View key={`tick-${cycle}-${i}`} style={[styles.tickContainer, { left: degree * PIXELS_PER_DEGREE }]}>
                        <View style={[styles.tick, isCardinal ? styles.cardinalTick : isMajor ? styles.majorTick : styles.minorTick]} />
                        {label ? <Text style={styles.tickLabel}>{label}</Text> : null}
                    </View>
                );
            }
        }
        return ticks;
    };

    const renderMarkers = () => {
        const allMarkers: React.JSX.Element[] = [];
        for (let cycle = -1; cycle <= 1; cycle++) {
            markers.forEach((marker, index) => {
                const degree = marker.degree + (cycle * 360);
                const IconComponent = getPlanetIcon(marker.label);
                allMarkers.push(
                    <TouchableOpacity
                        key={`marker-${cycle}-${index}`}
                        style={[styles.markerContainer, { left: degree * PIXELS_PER_DEGREE }]}
                        onPress={() => onMarkerPress?.(marker.label)}
                        activeOpacity={0.6}
                    >
                        <IconComponent size={45} color={Colors.primary} />
                        <Text style={styles.markerLabel}>{marker.label}</Text>
                    </TouchableOpacity>
                );
            });
        }
        return allMarkers;
    };

    return (
        <View style={styles.container}>
            <View style={styles.mask}>
                <Animated.View style={[styles.strip, animatedStyle]}>
                    {renderTicks()}
                    {renderMarkers()}
                </Animated.View>
            </View>
            <View style={styles.indicatorContainer}>
                <View style={styles.indicator} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 120,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
    },
    mask: {
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
    },
    strip: {
        height: '100%',
        position: 'absolute',
        left: width / 2,
        flexDirection: 'row',
    },
    tickContainer: {
        position: 'absolute',
        alignItems: 'center',
        width: 40,
        transform: [{ translateX: -20 }],
        bottom: 0,
    },
    markerContainer: {
        position: 'absolute',
        alignItems: 'center',
        width: 90,
        transform: [{ translateX: -45 }],
        top: 5,
    },
    markerIcon: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: Colors.primary,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    markerLabel: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 3,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    tick: {
        backgroundColor: Colors.textDim,
        width: 1,
    },
    cardinalTick: {
        height: 20,
        backgroundColor: Colors.text,
        width: 2,
    },
    majorTick: {
        height: 12,
        backgroundColor: Colors.textDim,
    },
    minorTick: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    tickLabel: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 8,
    },
    indicatorContainer: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
    },
    indicator: {
        width: 2,
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
});
