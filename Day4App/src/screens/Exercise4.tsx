import {useState} from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PrimaryButton from "@/components/PrimaryButton";

export default function Exercise4() {
    
    const insets = useSafeAreaInsets();
    const [meassage, setMessage] = useState("Nothing yet");

    return (
        <View>
            <StatusBar style="dark" />
            <Text
                style={styles.title}
            >
                Pressable states
            </Text>
            <Text>Last action : {meassage} </Text>

            <PrimaryButton
                title="Press or hold on"
                onPress={() => setMessage("pressed")}
                onLongPress={() => setMessage("Long pressed")}
            />

            <PrimaryButton
                title="Disabled"
                disabled
                onPress={() => setMessage("This never happens")}
            />

            <Button
                title="Build-in Button"
                onPress={() => setMessage("Built-in pressed")}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex:1,
        paddingHorizontal: 20,
        backgroundColor:"#f8fafc",
        gap:16
    },
    title: {
        fontSize: 28,
        fontWeight:"bold"
    },
    message: {
        fontSize:18,
        color:"#475569"
    }
})