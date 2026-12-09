import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Switch,
    Pressable,
    Modal,
    ActivityIndicator,
    Button,
    StyleSheet
} from "react-native";

import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Playground() {
    
    const insets = useSafeAreaInsets();
    const [name, setName] = useState("");
    const [notificatons, setNotifications] = useState(true);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const save = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setShowModal(true);
        }, 1500);
    };

    return (
        <View>
            <StatusBar style="dark" />
            <Text style={styles.title} >Settings</Text>

            <TextInput
                value={name}
                onChangeText={setName}
                placeholder='Your name'
                style={styles.input}
            />

            <View>
                <Text style={styles.row} >Notifications</Text>
                <Switch
                    value={notificatons}
                    onValueChange={setNotifications}
                />
            </View>

            <Pressable
                onPress={save}
                disabled={loading || name.trim() === ""}
                style={({ pressed }) => [styles.btn, (pressed || loading) && { opacity: 0.6 }]}
            >
                <Text style={styles.btnText} >Save</Text>
            </Pressable>

            {loading && <ActivityIndicator 
                size="large"
                style={{ marginTop:20 }}
            />}

            <Modal
                visible={showModal}
                transparent
                animationType='fade'
                onRequestClose={() => setShowModal(false)}
            >
                <View style={styles.backdrop}>
                    <View style={styles.dialog}>
                        <Text style={styles.label}>Saved , {name}!</Text>
                        <Button title='Close' onPress={() => setShowModal(false)} />
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
  screen: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: "#dddddd"
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20
    },
    input: {
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 8,
        padding: 12,
        backgroundColor: "white"
    },
    row: { 
    flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 20
    },
    label: {
        fontSize: 18
    },
    btn: { 
        backgroundColor: "#8a3e2b",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        
    },
    btnText: { 
        color: "white",
        fontSize: 18,
        fontWeight: "600"
    },
    backdrop: {
        flex: 1,
        backgroundColor: "#00000088",
        justifyContent: "center",
        padding: 24
    },
    dialog: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 12,
        gap: 12
    },
});