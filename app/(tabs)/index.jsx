import { TouchableOpacity, Text, View, StyleSheet, ActivityIndicator  } from "react-native";
import {router} from "expo-router";
import TaskManager from "../../components/TaskManager";
import { auth } from "../../firebase";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";


export default function Home(){
    const[userEmail, setUserEmail] = useState("");
    const[loading, setLoading] = useState(true);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user)=>{
            if(user){
                setUserEmail(user.email);
            }else{
                router.replace("/login");
            }
            setLoading(false);
        });
        return() => unsubscribe();
    }, []);

    if(loading) return(
        <View style = {styles.container}>
            <ActivityIndicator size="large" color="#007AFF"/>
        </View>
    )
    return(
        <View style = {styles.container}>
          <Text style={styles.welcome}>Welcome {userEmail || 'User'}! </Text>
        <TaskManager/>

        <TouchableOpacity
        onPress={()=> router.push("/add-note")}  style={styles.addNoteBtn}>
           <Text style={{color: "white", fontWeight:"bold"}}>Add New Note</Text>
        </TouchableOpacity>

        </View>
    );
} 

const styles = StyleSheet.create({
    container: {
        flex:1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    welcome:{
        fontSize: 20,
        fontWight: "bold",
        marginBottom: 20
    },
addNoteBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 10,
    marginBottom: 40,
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
})
