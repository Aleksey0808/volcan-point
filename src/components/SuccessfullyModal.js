import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput
} from 'react-native';

const SuccessfullyModal = ({ visible, onClose, navigation }) => {

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Image source={require('../../assets/read/successfully.png')} />
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Home');
              onClose();
            }}
          >
            <Image source={require('../../assets/read/done.png')} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F2F2F7',
    borderRadius: 14,
    width: '90%',
    gap: 20,
  },
});

export default SuccessfullyModal;
