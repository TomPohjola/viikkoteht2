import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import {Alert, Modal, StyleSheet, Text, Pressable, View} from 'react-native';

export default function App() {

  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      
    <Pressable onPress={() => setModalVisible(true)} >
      <Text style={styles.text}>Paina näyttääksesi Modalin!</Text>
    </Pressable>
       <Modal style={styles.modalView}
          animationType="slide"
          visible={modalVisible}>
          <View style={styles.modalView}>
            <View style={styles.flex}>
              <Text style={styles.text}>Tässä on modalin teksti</Text>
                <Pressable onPress={() => setModalVisible(false)}>
                  <Text style={styles.textClose}>Sulje modal</Text>
                </Pressable>
            </View>
          </View>
      </Modal>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  textClose: 
  {
    fontSize: 20,
    fontWeight: 'bold'
  },
  text: 
  {
    fontSize: 20
  },
  flex: 
  {
    gap: 30,
    flexDirection: 'column',
    alignItems: 'center',
  },
  container: 
  {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: 
  {
    marginTop: 200,
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
