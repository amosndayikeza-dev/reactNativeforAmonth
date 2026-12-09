import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Switch,
    Pressable,
    Modal,
    ActivityIndicator,
    Button, StyleSheet,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Exercise3() {
  const insets = useSafeAreaInsets();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Derived value: recalculated on every render, no state needed
  const isValid =
    name.trim().length > 0 && email.includes("@") && password.length >= 6;

  const signUp = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowModal(true);
    }, 2000);
  };

    return (
        <View
            style={[
                styles.screen,
                {
                    paddingTop: insets.top + 16
                }
            ]}
        >
            <StatusBar style="dark" />
            <Text style={styles.title} >Create account</Text>

            <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Name"
                maxLength={30}
                style={styles.input}
            />
            <Text style={styles.counter} > {name.length}/30 </Text>

            <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
            />

            <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password (min 6 characters)"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                style={styles.input}
            />

            <View style={styles.row} >
                <Text style={styles.label} >
                    Show password
                </Text>
                <Switch
                    value={showPassword}
                    onValueChange={setShowPassword}
                />
            </View>

            <Pressable
                onPress={signUp}
                disabled={!isValid || loading}
                style={({ pressed }) => [
                    styles.button,
                    (!isValid || loading) && styles.buttonDisabled,
                    pressed && { opacity: 0.7 },
                ]}
            >
                <Text style={styles.buttonText} >Sign up</Text>
            </Pressable>
                
            {loading && <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 20 }} />}
            
            <Modal
                visible={showModal}
                transparent
                animationType="fade"
                statusBarTranslucent
                onRequestClose={() => setShowModal(false)}
            >
                <View>
                    <View>
                        <Text>Welcome, {name} ! 🎉 </Text>
                        <Button title="Close" onPress={() => setShowModal(false)} />
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: "#f8fafc"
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
        backgroundColor: "white",
        marginTop: 12,
    },
  counter: {
        alignSelf: "flex-end",
      color: "#64748b",
      marginTop: 4
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 20
    },
    label: {
        fontSize: 16
    },
    button: {
        backgroundColor: "#2563eb",
        padding: 14, 
        borderRadius: 8,
        alignItems: "center"
    },
    buttonDisabled: {
        backgroundColor: "#94a3b8"
    },
    buttonText: { 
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
    dialogText: {
        fontSize: 20,
        textAlign: "center"
    },
});