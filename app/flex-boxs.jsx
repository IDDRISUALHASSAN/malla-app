import {View,Text, StyleSheet} from 'react-native';

export default function Flexlayout(){
    return((
        <View style = {styles.container1}>
            <Text style={styles.text}>Lay out using flex {'\n'}</Text> 
            

        <View style={styles.container}>
            <View style={styles.boxblue} />
            <View style={styles.boxred} />
            <View style={styles.boxyellow} />
        </View>
        </View>
    ))
}


const styles = StyleSheet.create({

    container:{
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    gap: 20
    },
    text:{
        textAlign: 'center',
        color:'black',
        textDecorationLine:'underline',
        fontWeight: 'bold'

    },

boxblue: {
    height: 100,
    width: 100,
    borderWidth: 10,
    
    backgroundColor: 'blue',
},
boxred: {
    height: 100,
    width: 100,
    borderWidth: 10,
     backgroundColor: 'red',
},
boxyellow: {
    height: 100,
    width: 100,
    borderWidth: 10,
    backgroundColor: 'yellow',
}

})
