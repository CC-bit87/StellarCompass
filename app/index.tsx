import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getPlanetIcon } from '../components/icons/PlanetIcons';
import { useSensors } from '../hooks/useSensors';
import { useAstro } from '../hooks/useAstro';
import { Compass } from '../components/Compass/Compass';
import { Colors } from '../constants/Colors';
import LiquidEther from '../components/Background/LiquidEther';
import { GlassCard } from '../components/ui/GlassCard';
import { BurgerMenu } from '../components/ui/BurgerMenu';
import { SearchableObject } from '../data/starCatalog';
import * as Haptics from 'expo-haptics';

export default function App() {
    const { heading, pitch, location, errorMsg } = useSensors();
    const [customObjects, setCustomObjects] = useState<any[]>([]);
    const [pinnedObjects, setPinnedObjects] = useState<string[]>([]); // Array of pinned object names
    const { bodies } = useAstro(location, customObjects);
    const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);

    const markers = bodies.map(b => ({
        label: b.name,
        degree: b.azimuth,
        type: b.type
    }));

    const formatDistance = (distance: number, type: string) => {
        if (type === 'moon') {
            return `${(distance).toFixed(0)} km`;
        } else {
            return `${distance.toFixed(3)} AU (${(distance * 149597870.7).toFixed(0)} km)`;
        }
    };


    const handleMarkerPress = (planetName: string) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setSelectedPlanet(planetName);
    };

    const handleSearch = (object: SearchableObject) => {
        let newObject: any;

        if (object.type === 'star' && object.data) {
            newObject = {
                name: object.name,
                ra: object.data.ra,
                dec: object.data.dec,
                type: 'star'
            };
        } else if (object.type === 'satellite') {
            // Use simplified name for ISS
            const simplifiedName = object.name.includes('ISS') ? 'ISS' : object.name;
            newObject = {
                name: simplifiedName,
                type: 'satellite'
            };
        }

        if (newObject) {
            // Check if object already exists
            const exists = customObjects.some(obj => obj.name === newObject.name);
            if (!exists) {
                // Add to existing objects instead of replacing - preserves pinned objects!
                setCustomObjects(prev => [...prev, newObject]);
            }
            // Auto-select the object
            setTimeout(() => setSelectedPlanet(newObject.name), 100);
        }
    };

    const togglePin = (objectName: string) => {
        if (pinnedObjects.includes(objectName)) {
            // Unpin
            setPinnedObjects(pinnedObjects.filter(name => name !== objectName));
        } else {
            // Pin
            setPinnedObjects([...pinnedObjects, objectName]);
        }
    };

    const handleCloseCard = () => {
        if (selectedPlanet) {
            // If the object is not pinned, remove it from customObjects
            if (!pinnedObjects.includes(selectedPlanet)) {
                setCustomObjects(prev => prev.filter(obj => obj.name !== selectedPlanet));
            }
        }
        setSelectedPlanet(null);
    };

    const selectedBody = selectedPlanet ? bodies.find(b => b.name === selectedPlanet) : null;
    const isPinned = selectedPlanet ? pinnedObjects.includes(selectedPlanet) : false;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LiquidEther colors={['#B19EEF', '#FF9FFC', '#5227FF']} />

            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <BurgerMenu onSelectObject={handleSearch} />
                </View>

                <View style={styles.compassContainer}>
                    <Compass heading={heading} markers={markers} onMarkerPress={handleMarkerPress} />
                </View>

                <View style={styles.mainContent}>
                    <ScrollView
                        style={styles.scrollView}
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {selectedBody ? (
                            <View style={styles.glassCardWrapper}>
                                <BlurView intensity={80} tint="dark" style={styles.glassPlanetCard}>
                                    <LinearGradient
                                        colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)', 'rgba(255,255,255,0.1)']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.planetCardGradient}
                                    >
                                        <View style={styles.topHighlight} />

                                        {/* Close button in top-right corner */}
                                        <TouchableOpacity
                                            onPress={handleCloseCard}
                                            activeOpacity={0.8}
                                            style={styles.closeButtonTopRight}
                                        >
                                            <BlurView intensity={40} tint="dark" style={styles.glassCloseButtonSmall}>
                                                <MaterialCommunityIcons
                                                    name="close"
                                                    size={20}
                                                    color={Colors.text}
                                                />
                                            </BlurView>
                                        </TouchableOpacity>

                                        <View style={styles.titleRow}>
                                            {(() => {
                                                const IconComponent = getPlanetIcon(selectedBody.name);
                                                return <IconComponent size={79} color={Colors.primary} />;
                                            })()}
                                            <Text style={styles.bodyTitle}>{selectedBody.name}</Text>
                                        </View>
                                        <Text style={styles.bodyType}>{selectedBody.type.toUpperCase()}</Text>

                                        <View style={styles.divider} />

                                        <View style={styles.infoRow}>
                                            <View style={styles.infoItem}>
                                                <Text style={styles.infoLabel}>AZIMUTH</Text>
                                                <Text style={styles.infoValue}>{selectedBody.azimuth.toFixed(1)}°</Text>
                                            </View>
                                            <View style={styles.infoItem}>
                                                <Text style={styles.infoLabel}>ELEVATION</Text>
                                                <Text style={styles.infoValue}>{selectedBody.elevation.toFixed(1)}°</Text>
                                            </View>
                                        </View>

                                        <View style={styles.additionalInfo}>
                                            <View style={styles.additionalInfoRow}>
                                                <Text style={styles.additionalLabel}>ROTATION:</Text>
                                                <Text style={styles.additionalValue}>{selectedBody.rotation || 'N/A'}</Text>
                                            </View>
                                            <View style={styles.additionalInfoRow}>
                                                <Text style={styles.additionalLabel}>MASS:</Text>
                                                <Text style={styles.additionalValue}>{selectedBody.mass || 'N/A'}</Text>
                                            </View>
                                            <View style={styles.additionalInfoRow}>
                                                <Text style={styles.additionalLabel}>AGE:</Text>
                                                <Text style={styles.additionalValue}>{selectedBody.age || 'N/A'}</Text>
                                            </View>
                                        </View>

                                        <BlurView intensity={60} tint="dark" style={styles.glassDistanceBox}>
                                            <LinearGradient
                                                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 1 }}
                                                style={styles.distanceGradient}
                                            >
                                                <Text style={styles.distanceLabel}>DISTANCE</Text>
                                                <Text style={styles.distanceValue}>
                                                    {formatDistance(selectedBody.distance, selectedBody.type)}
                                                </Text>
                                            </LinearGradient>
                                        </BlurView>

                                        {selectedBody.highlighted && (
                                            <View style={styles.toggleContainer}>
                                                <Text style={styles.toggleLabel}>Pin to compass</Text>
                                                <TouchableOpacity
                                                    onPress={() => togglePin(selectedBody.name)}
                                                    activeOpacity={0.9}
                                                    style={styles.toggleButton}
                                                >
                                                    <View style={[
                                                        styles.toggleTrack,
                                                        isPinned && styles.toggleTrackActive
                                                    ]}>
                                                        <View style={[
                                                            styles.toggleThumb,
                                                            isPinned && styles.toggleThumbActive
                                                        ]} />
                                                        <Text style={[
                                                            styles.toggleText,
                                                            styles.toggleTextOff,
                                                            isPinned && styles.toggleTextOffHidden
                                                        ]}>OFF</Text>
                                                        <Text style={[
                                                            styles.toggleText,
                                                            styles.toggleTextOn,
                                                            isPinned && styles.toggleTextOnVisible
                                                        ]}>ON</Text>
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        )}


                                    </LinearGradient>
                                </BlurView>
                            </View>
                        ) : (
                            <View style={styles.placeholderContainer}>
                                <Text style={styles.placeholderText}>Tap a planet on the compass</Text>
                            </View>
                        )}
                    </ScrollView>
                </View>

                <GlassCard style={styles.bottomInfo} intensity={20}>
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>HEADING</Text>
                            <Text style={styles.value}>{Math.round(heading)}°</Text>
                        </View>
                        <View>
                            <Text style={styles.label}>PITCH</Text>
                            <Text style={styles.value}>{Math.round(pitch)}°</Text>
                        </View>
                    </View>
                    {location ? (
                        <Text style={styles.coords}>
                            {location.coords.latitude.toFixed(4)}, {location.coords.longitude.toFixed(4)}
                        </Text>
                    ) : (
                        <Text style={styles.coords}>Waiting for GPS...</Text>
                    )}
                </GlassCard>
            </SafeAreaView >
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        paddingTop: 40,
        paddingHorizontal: 20,
        paddingBottom: 5,
        alignItems: 'flex-end',
        zIndex: 100,
    },
    compassContainer: {
        marginTop: -5,
        zIndex: 1,
    },
    mainContent: {
        flex: 1,
        width: '100%',
        zIndex: 10,
    },
    scrollView: {
        flex: 1,
        width: '100%',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    glassCardWrapper: {
        width: '100%',
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    glassPlanetCard: {
        borderRadius: 28,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    planetCardGradient: {
        padding: 18,
        alignItems: 'center',
    },
    topHighlight: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 3,
        gap: 12,
    },
    titleIcon: {
        marginRight: 10,
    },
    bodyTitle: {
        fontSize: 42,
        fontWeight: 'bold',
        color: Colors.text,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    bodyType: {
        fontSize: 11,
        color: Colors.primary,
        letterSpacing: 3,
        marginBottom: 12,
        fontWeight: '600',
    },
    divider: {
        height: 2,
        width: '80%',
        backgroundColor: 'rgba(255,255,255,0.3)',
        marginBottom: 12,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 12,
    },
    infoItem: {
        alignItems: 'center',
    },
    infoLabel: {
        fontSize: 10,
        color: Colors.textDim,
        letterSpacing: 1,
        marginBottom: 5,
    },
    infoValue: {
        fontSize: 24,
        color: Colors.text,
        fontWeight: 'bold',
    },
    additionalInfo: {
        width: '100%',
        marginTop: 8,
        marginBottom: 12,
        paddingHorizontal: 10,
    },
    additionalInfoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
        paddingVertical: 3,
    },
    additionalLabel: {
        fontSize: 9,
        color: Colors.textDim,
        letterSpacing: 1,
        fontWeight: '600',
    },
    additionalValue: {
        fontSize: 10,
        color: Colors.text,
        fontWeight: '500',
    },
    glassDistanceBox: {
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
    },
    distanceGradient: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    distanceLabel: {
        fontSize: 10,
        color: Colors.textDim,
        letterSpacing: 2,
        marginBottom: 5,
    },
    distanceValue: {
        fontSize: 18,
        color: Colors.primary,
        fontWeight: 'bold',
    },
    // Toggle Switch Styles
    toggleContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    toggleLabel: {
        color: Colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    toggleButton: {
        // Container for the toggle
    },
    toggleTrack: {
        width: 70,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.2)',
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
        paddingHorizontal: 4,
    },
    toggleTrackActive: {
        backgroundColor: '#8B5CF6',
        borderColor: '#A78BFA',
    },
    toggleThumb: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
        left: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 3,
    },
    toggleThumbActive: {
        left: 42, // 70 - 24 - 4 = 42
    },
    toggleText: {
        fontSize: 10,
        fontWeight: 'bold',
        position: 'absolute',
    },
    toggleTextOff: {
        color: 'rgba(255,255,255,0.7)',
        right: 8,
    },
    toggleTextOffHidden: {
        opacity: 0,
    },
    toggleTextOn: {
        color: '#FFFFFF',
        left: 8,
        opacity: 0,
    },
    toggleTextOnVisible: {
        opacity: 1,
    },
    // Close Button in Top-Right
    closeButtonTopRight: {
        position: 'absolute',
        top: 12,
        right: 12,
        zIndex: 1000,
    },
    glassCloseButtonSmall: {
        width: 32,
        height: 32,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    glassCloseButton: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.25)',
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },
    closeGradient: {
        paddingVertical: 12,
        paddingHorizontal: 32,
        alignItems: 'center',
    },
    closeButtonText: {
        color: Colors.text,
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    placeholderContainer: {
        opacity: 0.5,
    },
    placeholderText: {
        color: Colors.textDim,
        fontSize: 18,
    },
    bottomInfo: {
        margin: 10,
        marginBottom: 5,
        borderRadius: 16,
        maxHeight: 100,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 8,
    },
    label: {
        color: Colors.textDim,
        fontSize: 10,
        marginBottom: 3,
    },
    value: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    coords: {
        color: Colors.textDim,
        fontSize: 10,
        textAlign: 'center',
        fontFamily: 'monospace',
    },
});
