
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';

const Header = ({ navigation, type, deleteBook }) => {

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <TouchableOpacity  
          style={styles.button}
          onPress={() => {
            navigation.goBack();
          }}>
            {type ?
            <Image source={require('../../assets/back.png')} />
            :
            <Image source={require('../../assets/close.png')} />
            }
        </TouchableOpacity>
        {deleteBook ?
        <TouchableOpacity  
          style={styles.deleteButton}
          onPress={() => {
            deleteBook();
            navigation.goBack();
          }}>
            <Image style={{height: 18, width: 18}} source={require('../../assets/delete.png')} />
        </TouchableOpacity>
        :
        <View style={{padding: 20,}}></View>
        }
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    width: '100%'
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    width: '100%'
  },
  button: {
    padding: 5,
    zIndex: 999,
  },
  headerText: {
    color: '#e0e0e0ff',
    fontSize: 16,
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 53,
    width: 53
  },
});

export default Header;
