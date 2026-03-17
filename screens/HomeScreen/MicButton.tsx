import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons } from "@expo/vector-icons";

export default function MicButton({ onEmergency }: any) {
  const [recording, setRecording] = useState<any>(null);

  const startRecording = async () => {
    await Audio.requestPermissionsAsync();
    await Audio.setAudioModeAsync({ allowsRecordingIOS: true });

    const { recording } = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY
    );

    setRecording(recording);
  };

const stopRecording = async () => {
  if (!recording) return;

  await recording.stopAndUnloadAsync();
  setRecording(null);

  onEmergency();
};

  return (
  <TouchableOpacity
    style={styles.micButton}
    onPress={recording ? stopRecording : startRecording}
  >
    <Ionicons
      name={recording ? "stop-circle" : "mic"}
      size={40}
      color="white"
    />
  </TouchableOpacity>
);
}

const styles = StyleSheet.create({
  micButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
});