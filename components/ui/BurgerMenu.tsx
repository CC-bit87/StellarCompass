import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Modal, Text, FlatList, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { SEARCHABLE_OBJECTS, SearchableObject } from '../../data/starCatalog';
import Svg, { Path } from 'react-native-svg';

interface BurgerMenuProps {
    onSelectObject?: (object: SearchableObject) => void;
}

export const BurgerMenu: React.FC<BurgerMenuProps> = ({ onSelectObject }) => {
    const [visible, setVisible] = useState(false);

    const handleSelectObject = (object: SearchableObject) => {
        setVisible(false);
        onSelectObject?.(object);
    };

    return (
        <>
            <TouchableOpacity onPress={() => setVisible(true)} activeOpacity={0.8}>
                <BlurView intensity={50} tint="dark" style={styles.glassButton}>
                    <LinearGradient
                        colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.buttonGradient}
                    >
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <Path d="M3 12H21M3 6H21M3 18H21" stroke={Colors.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </Svg>
                    </LinearGradient>
                </BlurView>
            </TouchableOpacity>

            <Modal
                animationType="fade"
                transparent={true}
                visible={visible}
                onRequestClose={() => setVisible(false)}
            >
                <BlurView intensity={50} tint="dark" style={styles.modalContainer}>
                    <View style={styles.menuContent}>
                        <TouchableOpacity style={styles.closeButton} onPress={() => setVisible(false)}>
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>

                        {/* Search Sky Section */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <MaterialCommunityIcons name="telescope" size={20} color={Colors.primary} />
                                <Text style={styles.sectionTitle}>Search Sky</Text>
                            </View>
                            <View style={styles.searchListContainer}>
                                <FlatList
                                    data={SEARCHABLE_OBJECTS}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={styles.searchItem}
                                            onPress={() => handleSelectObject(item)}
                                            activeOpacity={0.7}
                                        >
                                            <MaterialCommunityIcons
                                                name={item.type === 'satellite' ? 'satellite-variant' : 'star'}
                                                size={16}
                                                color={Colors.primary}
                                                style={styles.itemIcon}
                                            />
                                            <View style={styles.itemTextContainer}>
                                                <Text style={styles.itemName}>{item.name}</Text>
                                                <Text style={styles.itemType}>{item.type.toUpperCase()}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    )}
                                    style={styles.searchList}
                                    nestedScrollEnabled={true}
                                    showsVerticalScrollIndicator={true}
                                />
                            </View>
                        </View>

                        {/* Divider */}
                        <View style={styles.divider} />

                        {/* Settings Section */}
                        <View style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <MaterialCommunityIcons name="cog" size={20} color={Colors.primary} />
                                <Text style={styles.sectionTitle}>Settings</Text>
                            </View>
                            <TouchableOpacity style={styles.menuItem}>
                                <Text style={styles.menuItemText}>Calibrate Compass</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.menuItem}>
                                <Text style={styles.menuItemText}>Select Celestial Bodies</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.menuItem}>
                                <Text style={styles.menuItemText}>About</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </BlurView>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    glassButton: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        width: 48,
        height: 48,
    },
    buttonGradient: {
        padding: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    menuContent: {
        width: '85%',
        maxHeight: '80%',
        backgroundColor: 'rgba(20, 20, 40, 0.95)',
        borderRadius: 20,
        padding: 20,
        borderColor: Colors.glassBorder,
        borderWidth: 1,
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 10,
    },
    closeText: {
        color: Colors.text,
        fontSize: 24,
    },
    section: {
        marginBottom: 10,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    searchListContainer: {
        maxHeight: 250,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 12,
        overflow: 'hidden',
    },
    searchList: {
        maxHeight: 250,
    },
    searchItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    itemIcon: {
        marginRight: 10,
    },
    itemTextContainer: {
        flex: 1,
    },
    itemName: {
        color: Colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    itemType: {
        color: Colors.textDim,
        fontSize: 10,
        marginTop: 2,
        letterSpacing: 1,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 15,
    },
    menuItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    menuItemText: {
        color: Colors.text,
        fontSize: 16,
    },
});
