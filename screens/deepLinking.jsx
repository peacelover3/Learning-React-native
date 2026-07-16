import { StyleSheet, Text, View, Linking, Image, TouchableOpacity ,Alert,} from 'react-native'
import { React, useState } from 'react'

export default function deepLinking() {
    function OpenWeb() {
        Linking.openURL('https://familycare.pk/')
    }
    function OpenDial() {
        Linking.openURL('tel:03262842245')
    }

    function SMS() {
        const number = '923053842103';
        const message = `Hello There , this is a offer from Developers , so if you're looking for Job Message me back`;
        Linking.openURL(`sms:${number}?body=${encodeURIComponent(message)}`)
    }
    function WhatsApp() {
        const phoneNumber = '923012831995';
        const message = 'Hi there this is a automated whatsapp message from the the learning app , so if you are looking for a job or you want to work with us please reply back to this message and we will get back to you as soon as possible.';
        // const encoded = encodeURIComponent(message);
        Linking.openURL(`https://wa.me//${phoneNumber}?text=${encodeURIComponent(message)}`);
        Linking.openURL(`https://wa.openinapp.co/a8lso`);
      
    }

    function Email() {
        const email = 'abdulrahman.at.office@gmail.com';
        const subject = 'This Mail Is From Learning App';
        const body = `Hello there, This is a respectful email from Learners i.e OP . So, we have a team of developers that can develop many applications using react native and we are looking for some ideas to make apps on , you don\'t need to pay anything to us .We arejust looking for ideas and we will give you payment if our app gets about 100 thousand downloads from Google Play Store or App Store. -Thanks for your precious time , -OP = Out`;



        Linking.openURL(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
    }

    function youtube() {
        Linking.openURL('https://youtube.com/@TheOPGamers0')
    }

    function Instagram() {
        Linking.openURL('https://instagram.com/@TheOPGamers0')
    }

    function Location() {
        Linking.openURL('https://www.google.com/maps/@33.7300032,73.0360489,16.14z?entry=ttu&g_ep=EgoyMDI1MDQwOS4wIKXMDSoASAFQAw%3D%3D')
    }

    function Learn() {
        Linking.openURL('https://reactnative.dev/docs/linking')
    }

    function GetOP() {
        Linking.openURL('https://t3.ftcdn.net/jpg/03/02/36/94/240_F_302369440_MsJ6hV6Gt8hEWpQdP82VoBGbayj45WCH.jpg')
    }

    // Functions about paragraph settings 
    const [text, setText] = useState(false)
    const toggleExpanded = () => {
        setText(!text);
    };





    return (
        <View style={styles.container} >

            <Text style={styles.headingText} >deepLinking</Text>

            <TouchableOpacity onPress={() => GetOP()} style={styles.ImageCard}>

                <Image style={styles.Image} source={{ uri: 'https://t3.ftcdn.net/jpg/03/02/36/94/240_F_302369440_MsJ6hV6Gt8hEWpQdP82VoBGbayj45WCH.jpg' }} />
            </TouchableOpacity>


            {/* <View> */}

            <TouchableOpacity style={styles.DetailCard} onPress={() => toggleExpanded()}  >

                <Text numberOfLines={text ? undefined : 1}  >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum illo sequi, soluta animi harum voluptatibus, voluptatum debitis natus sapiente vitae molestias. Nisi laborum voluptatum consequatur? . Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis repellat earum aut voluptas magnam. Magni, doloremque veniam vel atque impedit officiis pariatur repudiandae nam accusamus debitis, odio eaque dolorum deserunt assumenda suscipit esse veritatis enim repellendus cumque sequi harum possimus! Voluptates harum iste accusamus, ea quibusdam praesentium ratione architecto fugiat. </Text>




            </TouchableOpacity>

            <View style={styles.SocialDetails}>
                <TouchableOpacity onPress={() => WhatsApp()} ><Text style={styles.Instagram}>Hang, on WhatsApp</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => OpenWeb()} ><Text style={styles.Instagram}>Need Help ?</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => youtube()} ><Text style={styles.Instagram}>Go to youtube</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => Instagram()} ><Text style={styles.Instagram}>Go to Instagram</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => Email()} ><Text style={styles.Instagram}>Email Me </Text></TouchableOpacity>
                <TouchableOpacity onPress={() => SMS()} ><Text style={styles.Instagram}>SMS me </Text></TouchableOpacity>
                <TouchableOpacity onPress={() => OpenDial()} ><Text style={styles.Instagram}>Call me</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => Location()} ><Text style={styles.Instagram}>Our Location</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => Learn()} ><Text style={styles.Instagram}>Learn about Linking</Text></TouchableOpacity>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {

    },
    headingText: {
        backgroundColor: 'red',
        color: 'white',
        fontSize: 40,
        margin: 20,
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        fontFamily: 'Open Sans',
        borderRadius: 10,
        borderColor: 'blue',
        borderTopWidth: 5,
        borderBottomWidth: 1,
        borderTopEndRadius: 4
    },
    help: {
        fontSize: 30,
    },
    ImageCard: {
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        width: '100%',
        height: 210,
    },
    Image: {

        width: '95%',
        height: 200,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'red',
    },


    DetailCard: {
        margin: 10,
        padding: 30,
        backgroundColor: 'yellow'
    },
    SocialDetails: {
        margin: 10,
        padding: 10,
        backgroundColor: 'cyan',
        marginBottom: 20,
    },
    Instagram: {
        color: 'blue', // Use a valid color code or name
        fontSize: 20,
    }
})