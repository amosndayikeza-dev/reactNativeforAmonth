/*import { useState } from "react";
import {
  View, Text, Image, ImageBackground, Switch, ActivityIndicator,
  Modal, TextInput, Button, ScrollView, StyleSheet,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import StatItem from "../components/StatItem";
import PrimaryButton from "../components/PrimaryButton";

export default function ProfileScreen() {
  const [profile, setProfile] = useState({
    name: "Amina Niyonkuru",
    handle: "@amina",
    city: "Lisbon",
    bio: "Learning React Native in 30 days. I love building mobile apps and drinking coffee.",
    posts: "120",
    followers: "3.4k",
    following: "280",
  });
  const [isFollowing, setIsFollowing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftBio, setDraftBio] = useState("");

  const { name, handle, city, bio, posts, followers, following } = profile;

  const openEdit = () => {
    setDraftName(name);   // start the form with the current values
    setDraftBio(bio);
    setShowEdit(true);
  };

  const saveEdit = () => {
    setProfile({ ...profile, name: draftName, bio: draftBio }); // spread: copy + override
    setShowEdit(false);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 40 }}>
      <StatusBar style="light" />

      <ImageBackground
        source={require("../assets/images/icon.png")}
        style={styles.cover}
      />

      <Image source={require("../assets/images/icon.png")} style={styles.avatar} />

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.handle}>{handle} · {city}</Text>
      <Text style={styles.bio} numberOfLines={3}>{bio}</Text>

      <View style={styles.stats}>
        <StatItem value={posts} label="Posts" />
        <StatItem value={followers} label="Followers" />
        <StatItem value={following} label="Following" />
      </View>

      {/* Step 5: two buttons side by side }
      <View style={styles.buttonRow}>
        <View style={{ flex: 1 }}>
          <PrimaryButton
            title={isFollowing ? "Following ✓" : "Follow"}
            onPress={() => setIsFollowing(!isFollowing)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Message" onPress={() => alert("Messages coming soon")} />
        </View>
      </View>

      {/* Step 6: About section }
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        <View style={styles.row}>
          <ActivityIndicator color="#2563eb" />
          <Text style={styles.label}>Loading posts...</Text>
        </View>

        <PrimaryButton title="Edit profile" onPress={openEdit} />
      </View>

      <Modal
        visible={showEdit}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setShowEdit(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.dialog}>
            <Text style={styles.sectionTitle}>Edit profile</Text>
            <TextInput
              value={draftName}
              onChangeText={setDraftName}
              placeholder="Name"
              style={styles.input}
            />
            <TextInput
              value={draftBio}
              onChangeText={setDraftBio}
              placeholder="Bio"
              multiline
              style={[styles.input, { height: 90, textAlignVertical: "top" }]}
            />
            <PrimaryButton title="Save" onPress={saveEdit} />
            <Button title="Cancel" color="#64748b" onPress={() => setShowEdit(false)} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "white"
    },
    cover: {
        width: "100%",
        height: 180,
        backgroundColor: "#1e293b"
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: "white",
        alignSelf: "center", 
        marginTop: -50,
        backgroundColor: "#e2e8f0",
    },
    name: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 12
    },
    handle: {
        fontSize: 16,
        color: "#64748b",
        textAlign: "center",
        marginTop: 4
    },
    bio: {
        fontSize: 16,
        textAlign: "center",
        marginTop: 12,
        paddingHorizontal: 24
    },
    stats: {
        flexDirection: "row",
        marginTop: 24,
        paddingHorizontal: 16
    },
    buttonRow: {
        flexDirection: "row",
        gap: 12, 
        paddingHorizontal: 20,
        marginTop: 24,
        alignItems: "center"
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 28, gap: 16
    },
  sectionTitle: { 
        fontSize: 20,
        fontWeight: "bold"
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12
    },
    label: {
        fontSize: 16
    },
    backdrop: {
        flex: 1,
        backgroundColor: "#00000088",
        justifyContent: "center",
        padding: 24
    },
    dialog: {
        backgroundColor: "white",
        padding: 20, borderRadius: 12, gap: 12
    },
  input: { 
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 8, padding: 12
    },
});*/