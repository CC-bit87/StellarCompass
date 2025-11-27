import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { SEARCHABLE_OBJECTS, SearchableObject } from '../../data/starCatalog';

interface SearchBarProps {
    onSelectObject: (object: SearchableObject) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSelectObject }) => {
    const [showDropdown, setShowDropdown] = useState(false);

    const handleSelectObject = (object: SearchableObject) => {
        setShowDropdown(false);
        onSelectObject(object);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => setShowDropdown(!showDropdown)}
                activeOpacity={0.8}
            >
                <BlurView intensity={40} tint="dark" style={styles.dropdownButton}>
                    <LinearGradient
                        colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.buttonGradient}
                    >
                        <MaterialCommunityIcons name="telescope" size={18} color={Colors.primary} style={styles.icon} />
                        <Text style={styles.buttonText}>Search Sky</Text>
                        <MaterialCommunityIcons
                            name={showDropdown ? "chevron-up" : "chevron-down"}
                            size={18}
                            color={Colors.textDim}
                        />
                    </LinearGradient>
                </BlurView>
            </TouchableOpacity>

            {showDropdown && (
                <BlurView intensity={80} tint="dark" style={styles.dropdownContainer}>
                    <LinearGradient
                        colors={['rgba(30,30,40,0.95)', 'rgba(20,20,30,0.95)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.dropdownGradient}
                    >
                        <FlatList
                            data={SEARCHABLE_OBJECTS}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.dropdownItem}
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
                            style={styles.dropdownList}
                            nestedScrollEnabled={true}
                            showsVerticalScrollIndicator={true}
                        />
                    </LinearGradient>
                </BlurView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        zIndex: 200,
    },
    dropdownButton: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.25)',
        width: 180,
    },
    buttonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 10,
        justifyContent: 'space-between',
    },
    icon: {
        marginRight: 8,
    },
    buttonText: {
        flex: 1,
        color: Colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    dropdownContainer: {
        position: 'absolute',
        top: 45,
        left: 0,
        right: 0,
        height: 300,
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        zIndex: 1000,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
    },
    dropdownGradient: {
        flex: 1,
    },
    dropdownList: {
        flex: 1,
    },
    dropdownItem: {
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
});
