import React, { useContext } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../provider/auth";

const ProfileScreen = () => {
    const { logout, userInfo } = useContext(AuthContext);

    if (!userInfo) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle-outline" size={64} color="#FF3B30" />
                    <Text style={styles.errorTitle}>
                        Failed to fetch user details
                    </Text>
                    <Text style={styles.errorSubtitle}>
                        Please logout and try again.
                    </Text>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={logout}
                    >
                        <Ionicons name="log-out-outline" size={22} color="#FF3B30" />
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={styles.header}>
                    <View style={styles.profileImageContainer}>
                        {userInfo?.picture ? (
                            <Image
                                source={{ uri: userInfo?.picture }}
                                style={styles.profileImage}
                            />
                        ) : (
                            <View style={styles.profileImagePlaceholder}>
                                <Text style={styles.profileInitials}>
                                    {userInfo?.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                </Text>
                            </View>
                        )}
                    </View>
                    <Text style={styles.name}>{userInfo?.name}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Personal Details</Text>

                    <View style={styles.detailCard}>
                        <DetailRow icon="mail-outline" label="Email" value={userInfo?.email} />
                        {/* <Divider /> */}
                    </View>
                </View>

                <View style={styles.section}>
                    <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                        <Ionicons name="log-out-outline" size={22} color="#FF3B30" />
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

/* ------------------ */
/* Reusable Components */
/* ------------------ */

const DetailRow = ({ icon, label, value }) => (
    <View style={styles.detailRow}>
        <Ionicons name={icon} size={20} color="#666" />
        <View style={styles.detailText}>
            <Text style={styles.detailLabel}>{label}</Text>
            <Text style={styles.detailValue}>{value}</Text>
        </View>
    </View>
);

const Divider = () => <View style={styles.divider} />;

/* ------------------ */
/* Styles */
/* ------------------ */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },

    /* Error State */
    errorContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 16,
        color: "#000",
    },
    errorSubtitle: {
        fontSize: 14,
        color: "#666",
        marginVertical: 8,
        textAlign: "center",
    },

    /* Profile */
    header: {
        alignItems: "center",
        paddingVertical: 30,
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    profileImageContainer: {
        marginBottom: 16,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
    profileImagePlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#007AFF",
        justifyContent: "center",
        alignItems: "center",
    },
    profileInitials: {
        fontSize: 36,
        fontWeight: "bold",
        color: "#fff",
    },
    name: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#000",
    },
    bio: {
        fontSize: 16,
        color: "#666",
    },

    /* Sections */
    section: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 12,
    },
    detailCard: {
        backgroundColor: "#F5F5F5",
        borderRadius: 12,
        padding: 16,
    },
    detailRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
    },
    detailText: {
        marginLeft: 16,
    },
    detailLabel: {
        fontSize: 12,
        color: "#666",
    },
    detailValue: {
        fontSize: 16,
        fontWeight: "500",
    },
    divider: {
        height: 1,
        backgroundColor: "#E0E0E0",
    },

    /* Logout */
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        backgroundColor: "#F5F5F5",
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "#FF3B30",
    },
    logoutText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#FF3B30",
        marginLeft: 12,
    },
});

export default ProfileScreen;
