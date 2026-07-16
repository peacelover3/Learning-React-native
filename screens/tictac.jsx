import { View, Text, StyleSheet, SafeAreaView } from 'react-native'
import React from 'react'

export default function TicTac() {
    return (
        <SafeAreaView style={styles.screen}>

            <Text style={{color:'#7ec8e3'
, fontFamily: 'Saint', fontWeight: 'bold', textAlign: 'center', textAlignVertical: 'center', fontSize: 15, margin:5

            }} >Flat Cards</Text>   
            <View style={styles.bg} >
                <View style={styles.box}>
                    <Text style={styles.text} >Minecraft</Text>

                </View>
                <View style={styles.box}>
                    <Text style={styles.text} >Guess</Text>

                </View>
                <View style={styles.box}>
                    <Text style={styles.text} >Chess</Text>

                </View>

            </View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    screen:{
backgroundColor:'#050a30',
color :'#7ec8e3',

    },
    bg: {
        backgroundColor: '#050a30',
        // borderRadius: 12,
        // flex:1,
        height: 150,
        flexDirection: 'row',
        padding: 10,

    },
    box: {
        backgroundColor: '#000c66',


        borderWidth: 1.5,
        borderColor: '#0000ff',
        borderRadius: 5,
        width: 100,
        height: 100,
        margin: 5,
        // alignItems:'center',
        // textAlignVertical:'center',
        justifyContent: 'center'



    },
    text: {
        color: '#7ec8e3',
        fontFamily: 'Saint',
        fontWeight: 'bold',
        textAlign: 'center',
        // textAlignVertical: 'center',

    },
})