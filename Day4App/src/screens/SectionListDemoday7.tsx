import { SectionList, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SECTIONS = [
    { title: "A", data: ["Amina", "Alain", "Alice"] },
    { title: "B", data: ["Brice", "Bella"] },
    { title: "C", data: ["Chris", "Claudine", "Clement"] },
];

export default function SectionListDemo() {
    const insets = useSafeAreaInsets();

    return (
        <SectionList
            sections={SECTIONS}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => <Text style={styles.item}> {item} </Text>}
            renderSectionHeader={({ section }) => (
                <Text style={styles.header} > {section.title} </Text>
            )}
            stickySectionHeadersEnabled
            contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
        />
    );
}

const styles = StyleSheet.create({
    header: {
        fontSize: 16,
        fontWeight: "bold",
        backgroundColor: "#e2e8f0",
        paddingVertical: 6,
        paddingHorizontal: 16
    },
    item: {
        fontSize: 18,
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: "white"
    }
});

/**
 * Use it when your data has categories with headers: contacts A to Z, messages grouped by day, settings groups, a restaurant menu.
 */