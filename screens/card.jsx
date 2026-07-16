import { StyleSheet, Text, View, Image, SafeAreaView, TouchableOpacity, Linking } from 'react-native'
import React from 'react'

const ReadMore = () => {
    Linking.openURL(`https://en.wikipedia.org/wiki/Zakir_Naik`)
}
const Follow = () => {
    Linking.openURL(`https://www.instagram.com/drzakirnaik/?hl=en`) // open the link in the default browser
}

export default function Cardo() {
    return (
        <SafeAreaView>

            <Text style={styles.heading} >Blog Card</Text>


            <View style={styles.ImageCard}>
                <Text style={styles.Title} >Who Is This ? ?</Text>
                <Image style={styles.CardImage} source={{ uri: 'https://i.ytimg.com/vi/lsfCnA8AY7Q/oardefault.jpg?' }} />
                <Text style={styles.details} >Hi There , He is a muslim that is praying to his GOD. His name is "Dr. Zakir Naik", he was born in India , then after a long and maybe hard or easy  time of his life he was able to leave that contry and become and international schollar . he have visited many Contries including India , Iran , Saudi Arabia , Qatar , Dubai , Indonatia , Syria , United States of Amarica , United Kingdon , London , and Finally he have also Visited Islamabad Pakistan ! want to read more about him Click Below ! </Text>

                <View style={styles.container} >

                    <TouchableOpacity style={styles.ReadMore} onPress={() => ReadMore()}  ><Text>Read More</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.Follow} onPress={() => Follow()}  ><Text>Follow Him</Text></TouchableOpacity>
                </View>


            </View>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    heading: {
        backgroundColor: 'red',
        color: 'white',
        fontSize: 40,
        margin: 20,
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        borderRadius: 10,
        borderColor: 'blue',
        borderTopWidth: 5,
        borderBottomWidth: 1,
        borderTopEndRadius: 4
    },
    ImageCard: {
        alignItems: 'center',
        margin: 10,
        backgroundColor: 'yellow',
        padding: 13,
        borderColor: 'red',
        borderWidth: 2,
        borderRadius: 20,
        marginBottom: 15,
    },
    CardImage: {
        width: 300,
        height: 400,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'blue',
    },
    Title: {
        fontSize: 30,
        color: 'red',
        marginBottom: 4,
        fontWeight: '600',
    },
    details: {
        fontSize: 13,
        color: 'blue',
        marginTop: 4,
    },
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    ReadMore: {
        backgroundColor: 'orange',
        color: 'red',
        margin: 10,
        padding: 10,
        borderRadius: 5,
        borderBottomColor: 'red',
        // borderBottomWidth: 2,
        borderWidth:2,
        borderColor:'green',
    },
    Follow: {
        backgroundColor: 'orange',
        padding: 10,
        margin: 10,
        backgroundColor: 'orange',
        color: 'red',
        margin: 10,
        padding: 10,
        borderRadius: 5,
        borderBottomColor: 'blue',
        borderWidth:2,
        borderColor:'black',
    },
    SafeAreaView: {
        flex: 1,
        backgroundColor: 'white',
    },
});
