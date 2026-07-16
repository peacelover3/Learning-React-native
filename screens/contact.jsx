import { View, Text } from 'react-native'
import React from 'react'

export default function Contacts() {

    const contacts = [
        {
            id: 1,
            name: 'Sufyan',
            number: '03075215162',
            image: 'linkhere',
        }, {
            id: 1,
            name: 'Sufyan',
            number: '03075215162',
            image: 'linkhere',
        }, {
            id: 1,
            name: 'Sufyan',
            number: '03075215162',
            image: 'linkhere',
        }, {
            id: 1,
            name: 'Sufyan',
            number: '03075215162',
            image: 'linkhere',
        }, {
            id: 1,
            name: 'Sufyan',
            number: '03075215162',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx5Nkxqm3kq-kqAc0ecz0wHxVJyQb4bGZBnw&s',
        }, {
            id: 1,
            name: 'Sufyan',
            number: '03075215162',
            image: 'https://scontent.fmfg1-1.fna.fbcdn.net/v/t39.30808-6/476633868_1328166564866178_501239418843608952_n.jpg?stp=dst-jpg_s206x206_tt6&_nc_cat=111&ccb=1-7&_nc_sid=fe5ecc&_nc_ohc=CEHPrFx8ub4Q7kNvwEz_PsC&_nc_oc=AdljHVZkwacXGMolkwO09zHY7TMmVPLNzvu08YbsRHTESXyN3SZn2HKK6uYxHW4WRT0&_nc_zt=23&_nc_ht=scontent.fmfg1-1.fna&_nc_gid=U8B_9G2JBTsduCkmkp57hQ&oh=00_AfEFCyl8E8cmdY-RzOUci1IzAmKvc6QmSxmLwm01bzJOTw&oe=680668F7',
        },

    ]
    return (
        <View>

            <Text>Contacts</Text>
            <SafeAreaView>

                <Text style={styles.heading} >Contacts </Text>


                <View style={styles.ImageCard}>




                </View>

            </SafeAreaView>

        </View>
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

    },
    CardImage: {


    },
    Title: {

    },
    details: {

    },
    container: {

    },
    ReadMore: {

    },
    Follow: {

    },
    SafeAreaView: {

    },
});


