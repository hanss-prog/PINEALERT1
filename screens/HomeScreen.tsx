import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import LeafletMap from '../screens/HomeScreen/LeafletMap';
import MicButton from '../screens/HomeScreen/MicButton';
import IncidentPanel from '../screens/HomeScreen/IncidentPanel';
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import useRecorder from "../utils/useRecorder"; 

export default function HomeScreen({ navigation }: any) {
  const [emergency, setEmergency] = useState(false);
  const [open, setOpen] = useState(false);
const { startRecording, stopRecording, recording } = useRecorder();
  const handleEmergency = () => {
    setEmergency(true);
  };

  return (
    <View style={{ flex: 1 }}>

        <View style={styles.topButtons}>
  {/* PROFILE */}
  <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
    <Ionicons name="person-circle-outline" size={32} color="black" />
  </TouchableOpacity>

  {/* FRIENDS */}
  <TouchableOpacity onPress={() => navigation.navigate("Friends")}>
    <Ionicons name="people-outline" size={32} color="black" />
  </TouchableOpacity>
</View>

      <LeafletMap />

        <View style={styles.fabContainer}>
  
  {/* EXPANDED BUTTONS */}
  {open && (
    <>
<TouchableOpacity
  style={styles.fabItem}
  onPress={() => navigation.navigate("CreateGroup")}
>
  <Text style={styles.label}>New Group</Text>
</TouchableOpacity>

      <TouchableOpacity style={styles.fabItem}>
        <Text style={styles.label}>Group 1</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.fabItem}>
        <Text style={styles.label}>Group 2</Text>
      </TouchableOpacity>
    </>
  )}

  {/* MAIN + BUTTON */}
  <TouchableOpacity
    style={styles.fab}
    onPress={() => setOpen(!open)}
  >
    <Ionicons name={open ? "close" : "add"} size={24} color="white" />
  </TouchableOpacity>

</View>

      <View style={styles.bottom}>
        <MicButton onEmergency={handleEmergency} />
      </View>

      <IncidentPanel visible={emergency} />
    </View>
  );
}

const styles = StyleSheet.create({
  bottom: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
  },
    topButtons: {
  position: "absolute",
  top: 50,
  right: 20,
  flexDirection: "row",
  gap: 15,
  zIndex: 10,
},

fabContainer: {
  position: "absolute",
  right: 20,
  bottom: 100,
  alignItems: "flex-end",
},

fab: {
  backgroundColor: "#333",
  width: 55,
  height: 55,
  borderRadius: 30,
  justifyContent: "center",
  alignItems: "center",

  elevation: 6,
},

fabItem: {
  backgroundColor: "#444",
  padding: 10,
  borderRadius: 10,
  marginBottom: 10,
},

label: {
  color: "white",
},

});