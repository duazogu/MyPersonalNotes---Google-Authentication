import {useEffect, useState} from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator,  } from "react-native";
import {Link} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function TaskManager(){
    const[notes, setNotes] = useState([]);
    const[loading, setLoading] = useState(false);
    useEffect(()=>{
        loadNotes();
    },[])

    const loadNotes = async() => {
        try{
            const stored = await AsyncStorage.getItem("notes");

            if(stored){
                setNotes(JSON.parse(stored));
            }else{
                setNotes([]);
            }
        }catch(e){
            console.log("Error loading notes", e);
        }
    };

    const deleteNote = async (id) => {
        try{
            const updated = notes.filter((item)=> item.id !==id);
            setNotes(updated);
            await AsyncStorage.setItem("notes", JSON.stringify(updated));       
         }
    catch(e){
        console.log("Error deleting note", e);
    }
}

const renderEmpty = () => (
    <Text style = {styles.emptyText}>No notes yet. Add you first note!</Text>
);

const renderHeader = () => (
        <View>
        <Text style = {styles.header}>Your Notes</Text>        
         </View>
);

const renderFooter = () => (
    <Text style = {styles.listFooter}>End of the list</Text>
);

const renderSeperator = () => <View style = {styles.seperator}/>;
    
return (
        <View style ={{flex:1}}>
          { loading ? (
                <ActivityIndicator size = "large"  color = "#007AFF" style = {{marginTop: 20}}/>
            ) : (
                <FlatList
                style = {styles.container}
                data = {notes}
                keyExtractor={(item)=>item.id}
                renderItem = {({item})=>(
                    <View style = {styles.noteItem}>
                        <Link href = {`/task/${item.id}`}>
                        <Text>{item.title}</Text>
                        </Link>
                        <TouchableOpacity onPress = {()=> deleteNote(item.id)}>
                            <Text style={{color:"red"}}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                )}
                ItemSeparatorComponent={renderSeperator}
                ListEmptyComponent={renderEmpty}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={renderFooter}/>
                
            )}
        </View>
    );

};

const styles = StyleSheet.create({
    noteItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "lightblue",
        padding: 12,
        borderRadius: 8,
        marginBottom: 4,
        elevation: 2,
    },
    seperator : {height: 8},
    emptyText: {
        textAlign: "center",
        marginTop: 40,
        fontSize: 16,
        color: "#888",
    },
    listHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
  },
  listFooter: {
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
    color: "#666",
  },
  fetchText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

});