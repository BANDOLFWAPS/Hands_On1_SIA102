import React, { useEffect, useRef } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ArtisticForm() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.main}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
          <Text style={styles.heading}>📝 User Input Form</Text>

          {["Name:", "Address:", "Course:"].map((label, index) => (
            <View key={index} style={styles.inputGroup}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                placeholder="Type here..."
                placeholderTextColor="#aaa"
                style={styles.input}
              />
            </View>
          ))}

          <View style={styles.buttonGroup}>
            <TouchableOpacity style={styles.submitBtn} activeOpacity={0.7}>
              <View style={styles.gradientBtn}>
                <Text style={styles.buttonText}>Submit</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} activeOpacity={0.7}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "#e0f7fa",
  },
  container: {
    width: "85%",
    padding: 25,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#333",
    shadowColor: "#aaa",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },
  submitBtn: {
    flex: 1,
    marginRight: 10,
    borderRadius: 12,
    overflow: "hidden",
  },
  gradientBtn: {
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#2196F3",
  },
  cancelBtn: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 12,
    borderRadius: 12,
    borderColor: "#f44336",
    borderWidth: 2,
    backgroundColor: "white",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  cancelText: {
    color: "#f44336",
    fontWeight: "bold",
    fontSize: 16,
  },
});