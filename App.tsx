import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useState,useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';
import FAB from './components/FAB';

export default function App() {
   useEffect(() => {
    NavigationBar.setVisibilityAsync('immersive');
  }, []);
  const [count,setCount] = useState(10);
  return (
    <View style={styles.container}>
      <Text style={styles.floatingText}>Counter App</Text>
      <Text style={styles.textHuge}>{count}</Text>
    { /* <Pressable
        style={styles.floatingButton} 
        onPress={() => setCount(count + 1)}
        onLongPress={() => setCount(0)}>
        <Text style={{ color: 'white' ,fontSize:20}}>+1</Text>
      </Pressable>*/}
      <FAB 
        label="+1"
        onPress={() => setCount(count + 1)}
        onLongPress={() => setCount(0)}
        position='right'/>
      <FAB 
        label="Reset"
        onPress={() => setCount(0)}
        position='left'/>
      <StatusBar hidden />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHuge:{
      fontSize: 120,
      fontWeight:'100'
  },
  floatingText:{
    position:'absolute',
    top:0,
    backgroundColor:'#65558F',
    padding:20,
    shadowColor: '#000',//solo en ios
    shadowOffset: { width:0, height:4},
    shadowOpacity: 0.3,
    elevation:3,
    shadowRadius:4,
    width:'100%',
    textAlign:'center',
    color:'white',
    fontSize:40
  }
});
