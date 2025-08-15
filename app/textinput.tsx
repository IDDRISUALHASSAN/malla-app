import React, { useState } from "react";
import {Text, View, StyleSheet, TextInput, Image, ScrollView} from 'react-native';


export default function MyText() {
        const [value, setvalue] = useState('');
        console.log(value);


    return (
        <View>
            <Text style={styles.text}>  Text input for all</Text>
            <TextInput value={value} placeholder="eneter your text" style={styles.input} onChangeText={setvalue}/> 

            <ScrollView style={{marginTop: 20, marginBottom: 20}} >
            <Image source = {require('../assets/images/aaa.jpg')} style={{width: 200, height: 200, marginTop: 20}} />
            <Image source = {require('../assets/images/aaa.jpg')} style={{width: 200, height: 200, marginTop: 20}} />
            <Image source = {require('../assets/images/ccc.jpg')} style={{width: 200, height: 200, marginTop: 20}} />
            <Image source = {require('../assets/images/bb.jpg')} style={{width: 200, height: 200, marginTop: 20}} />
            
            </ScrollView>
            
            
        </View>
    );

}
const styles = StyleSheet.create({
    view: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    text: {
        textAlign: 'center',
        fontWeight: '400',
        color: 'green'
    },
    input: {
        height: 40,
        width: 200,
        borderColor: 'gray',
        borderWidth: 1,
        paddingLeft: 10,
        marginTop: 10,
    }
});