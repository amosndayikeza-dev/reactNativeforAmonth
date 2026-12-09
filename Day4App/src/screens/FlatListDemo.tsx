import {FlatList, View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Contact = { id: string; name: string; phone: string };

const CONTACTS: Contact[] = Array.from({ length: 50 }, (_, i) => ({
    id: String(i + 1),
    name: `Contact ${i + 1}`,
    phone: `+000 000 ${String(i + 1).padStart(3, "0")}`,
}));

const Separator = () => <View style={styles.Separator} />;

export default function FlatListDemo() {
    const insets = useSafeAreaInsets();

    return (
        <FlatList
            data={CONTACTS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <View style={styles.row} >
                    <Text style={styles.name} >{item.name}</Text>
                    <Text style={styles.phone}> {item.phone} </Text>
                </View>
            )}
            ItemSeparatorComponent={Separator}
            ListHeaderComponent={<Text style={styles.title}>Contacts</Text>}
            ListFooterComponent={<Text style={styles.footer}>— end of list —</Text>}
            ListEmptyComponent={<Text style={styles.footer}>No contacts yet</Text>}
            contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}
            style={{ backgroundColor: "#f8fafc" }}
        />
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize:28,
        fontWeight: "bold",
        paddingHorizontal: 16,
        marginBottom:12
    },
    row: {
        backgroundColor:"white",
        paddingVertical: 14,
        paddingHorizontal:16,
    },
    name: {
        fontSize:18,
        fontWeight: "600",
    },
    phone: {
        fontSize:14,
        color: "#64748b",
        marginTop:2,
    },

    Separator: {
        height:1,
        backgroundColor:"#e2e8f0",
    },
    footer: {
        textAlign:"center",
        color:"#94a3b8",
    }
})