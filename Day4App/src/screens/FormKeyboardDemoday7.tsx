import { KeyboardAvoidingView, Platform, ScrollView, TextInput, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function FormKeyboardDemo() {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 20, gap: 16 }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <Text style={{ fontSize: 28, fontWeight: "bold" }}>Long form</Text>
        {Array.from({ length: 8 }, (_, i) => (
          <TextInput
            key={i}
            placeholder={`Field ${i + 1}`}
            style={{ borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 12, backgroundColor: "white" }}
          />
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}