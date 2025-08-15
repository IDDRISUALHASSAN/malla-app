import { View, Text, StyleSheet, Button, SafeAreaView, ScrollView } from 'react-native';
import React, { useState } from 'react';
import MyTextInput from '../textinput';
import ScrollViewComponent from '../scrollview';
import Flexlayout from '../flex-boxs';

export default function HOME() {
  const [count, setCount] = useState(0);

  function co() {
    setCount(count + 1);
  }

  return (
    <SafeAreaView style={styles.view1}>
     
        <Text style={styles.home}>HOME</Text>
        <Text style={styles.count}>Count is: {count}</Text>
        <Button title="Click me" color="red" onPress={co} />
         <ScrollView contentContainerStyle={styles.scrollContainer}>

        <ScrollViewComponent />
       
        <MyTextInput />
         <Flexlayout />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  view1: {
    flex: 1,
    backgroundColor: '#fff'
  },
  scrollContainer: {
    padding: 10
  },
  home: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  count: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center'
  }
});
