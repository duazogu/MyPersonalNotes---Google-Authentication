import React, { useEffect } from "react";
import {StyleSheet, TouchableOpacity, View, Text} from "react-native";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { router } from "expo-router";



export default function GoogleLogin() {
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Logged in user:", user);
    router.push("/");
    } catch (error) {
      console.error("Google login error:", error);
    }
  };

  return (
    <View>
    <TouchableOpacity style={styles.btn} onPress={handleGoogleLogin}>
            <Text style={styles.btnText}>Sign Up With Google</Text>
          </TouchableOpacity>
          </View>
  );
}

const styles = StyleSheet.create({
      btn: {
        backgroundColor: "#007AFF",
        padding: 14,
        borderRadius: 8,
        marginTop: 15
    },
    btnText: { 
      color: "white", 
      textAlign: "center", 
      fontWeight: "600" },
})




