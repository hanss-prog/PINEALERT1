import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://via.placeholder.com/100" }}
        style={styles.avatar}
      />

      <Text style={styles.name}>User Name</Text>

      <TouchableOpacity style={styles.button}>
        <Text>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text>Favorites</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text>Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout}>
        <Text style={{ color: "white" }}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "bold", marginBottom: 20 },
  button: {
    width: "80%",
    padding: 12,
    backgroundColor: "#ddd",
    marginVertical: 5,
    borderRadius: 10,
  },
  logout: {
    marginTop: 20,
    backgroundColor: "red",
    padding: 12,
    borderRadius: 10,
  },
});