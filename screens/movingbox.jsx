import React from 'react';
import { View, Text, ScrollView, SafeAreaView,StyleSheet } from 'react-native';

const MovingBox = () => {
    return (
        <SafeAreaView style={styles.screen}>
            <Text style={{
                color: '#efcfa0',
                fontFamily: 'Saint',
                fontWeight: 'bold',
                textAlign: 'center',
                textAlignVertical: 'center',
                fontSize: 15,
                margin: 5
            }}>
                Moving Cards
            </Text>
            <ScrollView horizontal={true}>
                <View style={styles.bg}>
                    <View style={styles.box}>
                        <Text style={styles.text}>tap</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>me</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>to</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>go 🚑</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>to 🤖</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>the 🤑</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>right 🥸</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>side 😎</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>😂</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.text}>🙌</Text>
                    </View>
                    
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    screen:{
        backgroundColor:'#532200',
        color :'white',
        
            },
    bg: {
        backgroundColor: '#532200',

    
        // borderRadius: 12,
        // flex:1,
        height: 150,
        flexDirection: 'row',
        padding: 10,
        margin: 0,

    },
    box: {
        backgroundColor: '#914110',
        borderWidth: 1.5,
        borderColor: 'orange',
        borderRadius: 5,
        width: 100,
        height: 100,
        margin: 5,
        // alignItems:'center',
        // textAlignVertical:'center',
        justifyContent: 'center',
        borderRadius: 10,
        shadowColor: 'white',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 902,
        shadowRadius: 3.84,
        elevation: 5,



    },
    text: {
        color: '#efcfa0',
        fontFamily: 'Saint',
        fontWeight: 'bold',
        textAlign: 'center',
        // textAlignVertical: 'center',

    },
})

export default MovingBox;