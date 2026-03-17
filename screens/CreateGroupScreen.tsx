import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";

export default function CreateGroupScreen({ navigation }: any) {
  const [name, setName] = useState("");

  const createGroup = () => {
    navigation.navigate("Chat", {
      user: { name }, // reuse chat screen
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Group Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />
      <Button title="Create Group" onPress={createGroup} />
    </View>
  );
}