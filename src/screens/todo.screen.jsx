import React from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFrappeCreateDoc, useFrappeGetDocList } from "frappe-react-sdk";

const TodoScreen = () => {
    const { data, error, isValidating } = useFrappeGetDocList("ToDo", {
        fields: ["name", "description"],
    });

    // Loading
    if (isValidating) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator size="large" />
                <Text>Loading todos...</Text>
            </SafeAreaView>
        );
    }

    // Error
    if (error) {
        return (
            <SafeAreaView style={styles.center}>
                <Text style={styles.errorText}>
                    Failed to load todos
                </Text>
            </SafeAreaView>
        );
    }

    // Empty state
    if (!data || data.length === 0) {
        return (
            <SafeAreaView style={styles.center}>
                <Text>No todos found</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.btnContainer}>
                <TouchableOpacity style={styles.btn} onPress={handleCreateTodo} >
                    <Ionicons name="add" size={24} color="#fff" />
                    <Text style={styles.btnText}>Add</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={data}
                keyExtractor={(item) => item.name}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.todoCard}>
                        <Text style={styles.todoText}>
                            {item.description}
                        </Text>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

export default TodoScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    list: {
        padding: 16,
    },
    todoCard: {
        padding: 16,
        marginBottom: 12,
        backgroundColor: "#F5F5F5",
        borderRadius: 10,
    },
    todoText: {
        fontSize: 16,
        color: "#000",
    },
    errorText: {
        color: "red",
        fontSize: 16,
    },
    btnContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    btn: {
        backgroundColor: "#007AFF",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        alignSelf: "flex-end",
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    btnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    }
});