import React, { useContext } from "react";
import { AuthContext } from "../provider/auth";
import { AuthNavigator } from "./auth.navigator";
import { Ionicons, Octicons } from '@expo/vector-icons';
import { NavigationContainer } from "@react-navigation/native";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/home.screen";
import TodoScreen from "../screens/todo.screen";
import ProfileScreen from "../screens/profile.screen";

const { Navigator, Screen } = createBottomTabNavigator();

const getTabIcon = (routeName, isFocused) => {
    const iconColor = isFocused ? "#007AFF" : "#666";
    const iconSize = 24;

    switch (routeName) {
        case 'Home':
            return <Ionicons name="home" size={iconSize} color={iconColor} />;
        case 'Profile':
            return <Ionicons name="person" size={iconSize} color={iconColor} />;
        case 'Todo':
            return <Octicons name="tasklist" size={iconSize} color={iconColor} />;
        default:
            return <Ionicons name="help-circle" size={iconSize} color={iconColor} />;
    }
};

const BottomTabBar = ({ navigation, state }) => (
    <View style={styles.tabBar}>
        {
            state.routes.map((route, index) => {
                const isFocused = state.index === index;

                const onPress = () => {
                    navigation.navigate(route.name);
                };

                return (
                    <TouchableOpacity
                        key={route.key}
                        style={[styles.tab, isFocused && styles.tabActive]}
                        onPress={onPress}
                    >
                        {getTabIcon(route.name, isFocused)}
                        <Text style={[styles.tabText, isFocused && styles.tabTextActive]}>
                            {route.name}
                        </Text>
                    </TouchableOpacity>
                );
            })
        }
    </View>
);

const TabNavigator = () => (
    <Navigator tabBar={(props) => <BottomTabBar {...props} />}>
        <Screen name="Home" component={HomeScreen} />
        <Screen name="Todo" component={TodoScreen} />
        <Screen name="Profile" component={ProfileScreen} />
    </Navigator>
);

export const AppNavigator = () => {
    const { isAuthenticated } = useContext(AuthContext);
    return (
        <NavigationContainer>
            {isAuthenticated ? <TabNavigator /> : <AuthNavigator />}
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: "#e0e0e0",
        paddingBottom: 8,
        paddingTop: 8,
    },
    tab: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 12,
    },
    tabActive: {
        borderTopColor: "#007AFF",
    },
    tabText: {
        fontSize: 12,
        color: "#666",
        marginTop: 4,
    },
    tabTextActive: {
        color: "#007AFF",
        fontWeight: "600",
    },
});