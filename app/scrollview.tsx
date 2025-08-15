import { Colors } from "@/constants/Colors";
import { ScrollView, Text, View, StyleProp, StyleSheet } from "react-native";

 export default function ScrollViewComponent(){

    return(
        <View style = {styles.view}>
            <Text style={{color:'blue',fontWeight:'bold'}}>
                My SCROLL VIEW COMPONENT
            </Text>
            <ScrollView style={styles.scrollView} bounces={false}>
                {
                    [...Array(20)].map((_, index) => (
                        <View key={index} style={styles.box}>
                            <Text>{index + 1}</Text>
                        </View>
                    ))
                }

            </ScrollView>

        </View>

    )
}


const styles = StyleSheet.create({
view:{
 
},
scrollView:{
    
},
box: {
    
    padding: 16,
    margin: 8,
    backgroundColor: "blue",
    alignItems: "center",
    borderRadius: 8,
    color: 'blue',
    
}
})