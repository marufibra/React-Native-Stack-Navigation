import { View,Text,StyleSheet } from "react-native";

export default function AboutScreen({route}){
    const {name,age,country} = route.params;
    return (
        <View style={styles.container}>
            <Text style={styles.text}>About Screen</Text>
            <Text>Name: {name}</Text>
            <Text>Age: {age}</Text>
            <Text>Country: {country}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text:{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom:16,
    }
})