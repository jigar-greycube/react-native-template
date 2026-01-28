import React, { useContext } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { AuthContext } from "../provider/auth";

const LoginScreen = () => {
    const { isAuthenticated, promptAsync, request } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            {!isAuthenticated && (
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                        promptAsync();
                    }}
                    disabled={!request}
                >
                    <Text style={styles.buttonText}>Login with Frappe</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    button: {
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
});

export default LoginScreen;