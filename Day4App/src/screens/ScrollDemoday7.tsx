import { ScrollView, View, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const COLORS = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"];

export default function ScrollDemoday7() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: "#f8fafc" }}
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
                gap: 12,
            }}
            showsVerticalScrollIndicator={false}
        >
            <StatusBar style="dark" />
            <Text style={styles.title} >Vertical ScrollView</Text>

            {/** a horizontanl scrollview nested inside a vertical one is fine */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12 }}
            >
                {COLORS.map((color) => (
                    <View
                        key={color}
                        style={[styles.chip, { backgroundColor: color }]}

                    />
                ))}

                {Array.from({ length: 4 }, (_, i) => (
                    <View key={i} style={styles.box} >
                        <Text> Box {i + 1} </Text>
                    </View>
                ))}
                
            </ScrollView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: "bold"
    },
    chip: {
        width: 120,
        height: 80,
        borderRadius: 12
    },
    box: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 8
    }
});