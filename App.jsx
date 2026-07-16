// import React, { useState } from 'react';
import React, { useState, useEffect } from 'react';
// import { TabView, SceneMap } from 'react-native-tab-view';
// import { Picker } from '@react-native-picker/picker';

import {
  Pressable,
  Text,
  View,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';

import Boxers from './screens/tictac';
import MovingBox from './screens/movingbox';
import Images from './screens/image';
import Linkineop from './screens/deepLinking';
import Cardo from './screens/card';


const Home = () => {
  return (
    <SafeAreaView style={styles.container} >
      <ScrollView>
      <Boxers />
      <MovingBox />
      <Images />

<Linkineop />
<Cardo />
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    // backgroundColor: '#f5f5f5',
    marginBottom:10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Home;


