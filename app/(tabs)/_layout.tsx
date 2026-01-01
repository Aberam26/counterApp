
import React, { useState } from 'react';
import { StyleSheet, Text, View,Button} from 'react-native';

export default function TabLayout() {

const[count,setCount]=useState(0);

const increment= () => {
  setCount(count+1);
}

const decrement = () => {
  setCount(count-1);
}


  return (
    <View style={styles.container}>
      <Text style={styles.text}>{count}</Text>
      <View style={styles.buttonContainer}>
        <Button onPress={increment} title='Increment'/>
        <Button onPress={decrement} title='Decrement'/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: 'bold',
    fontSize: 42,
    color: 'black',
    marginBottom:20
  },
  buttonContainer: {
    flexDirection:"row",
    width:"80%",
    justifyContent:"space-around"
  }
});
