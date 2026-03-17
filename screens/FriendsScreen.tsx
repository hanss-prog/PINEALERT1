import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";

const friends = [
  { id: "1", name: "Mazie" },
  { id: "2", name: "Khlade" },
  { id: "3", name: "Feona" },
];

export default function FriendsScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <FlatList
        data={friends}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate("Chat", { user: item })}
          >
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: {
    padding: 15,
    backgroundColor: "#eee",
    marginBottom: 10,
    borderRadius: 10,
  },
});