import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const Images = () => {
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Image Screen</Text>


            <Image source={{ uri: 'https://cdn.pixabay.com/photo/2017/02/08/17/24/fantasy-2049567_1280.jpg' }} style={styles.image} />
            <View style={styles.card}>

                <View style={styles.cardDetails}>

                    <Text style={styles.cardTitle} > Butterfly </Text>
                    <Text style={styles.cardLabel} > 2000 PKR </Text>
                    <Text style={styles.cardDescription} > This is a natural butterfly Picture . this is the natural beauty of our planet , the EARTH ! ... Save nature save yourself , this is the rule of living. </Text>
                    <Text style={styles.cardLife} > 1 year </Text>

                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: '#fff',
    },
    card: {
        backgroundColor: '#0b050a', marginHorizontal: 15,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        paddingTop: 0,
        paddingRight: 0,
        // marginLeft:15,
        // marginVertical:15
        // margin:50
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    image: {
        width: 330,
        height: 250,
        // borderRadius: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        // margin: 5,
        // justifyContent: 'center',
        // alignItems: 'center',
        // borderWidth: 2,
        // borderColor:'orange',
    },
    cardDetails: {

        padding: 10,
        justifyContent: 'center',
        // alignItems: 'center',



    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#F79489',
        // backgroundColor: '#c3e0e5',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        width:100,



        marginTop: 10,

    },
    cardLabel: {
        color: '#F8AFA6',
        // backgroundColor: '#5885af',
        width: 100,


        marginTop: 10,
    },
    cardDescription: {
        color: '#FADCD9',
        // backgroundColor: '#41729f',
        // borderTopLeftRadius: 10,
        borderRadius: 10,
        // borderTopRightRadius: 10,
        padding: 10,


        marginTop: 10,
    },
    cardLife: {
        color: '#FADCD9',
        // backgroundColor: '#274472',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        width: 100,
        padding: 5,
        fontSize: 15,


        marginTop: 10,
    },

});

export default Images;