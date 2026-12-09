import { View, Text, Image, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function Exercise2() {
    return (
        <View style={styles.screen}>
            <StatusBar style="dark" />

            <View style={styles.card}>
                <Image
                    source={require("../../assets/images/icon.png")}
                    style={styles.avatar}
                />

                <Text style={styles.name}>
                    Amina <Text style={styles.lastName} >NIYONKURU</Text>
                </Text>
                <Text style={styles.job} >Mobile App Developer</Text>
                <Text style={styles.phone}>📞 +257 000 000 000</Text>
                <Text
                    style={styles.description}
                    numberOfLines={2}
                >
                    I build mobile apps with React Native and Expo.
                    I enjoy turning ideas into simple, fast,
                    and beautiful apps that people use every day.
                </Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "#f1f5f9",
    },
    card: {
        width: "80%",
        padding: 20,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: "#fdece5",
        backgroundColor: "#fffafa",
        alignItems: "center",
        elevation: 10,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 12,
        backgroundColor: "#e2e8f0",
        padding:6,
    },
    name: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#0f172a",
    },
    lastName: {
        color: "#2563eb"
    },
    job: {
        fontSize: 16,
        color: "#9ca4af",
        marginTop: 4,
    },
    phone: {
        fontSize: 16,
        marginTop: 10,
    },
    description: {
        fontSize: 14,
        color: "#334155",
        textAlign: 'center'
    }
});