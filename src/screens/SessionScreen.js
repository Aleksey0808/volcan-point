
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const SessionScreen = ({ navigation, route }) => {
  const { books, goals, updateBook } = useGame();
  const { book } = route.params;
  const [showInput, setShowInput] = useState(false);
  const [note, setNote] = useState('');

  const saveNotes = () => {
    updateBook(book.id, {
      notes: note,
    });
    navigation.navigate('AddPages', { book });
  };

  return (
    <LinearGradient
        colors={['#3d3a5aff', '#4b5664ff']}
        style={{flex: 1}}
      >
      <SafeAreaView style={styles.container}>
        <Header navigation={navigation} type={true} />
        {!showInput ?
        <View style={styles.wrapper}>
          <Text style={styles.text}>Would you like to add notes?</Text>
          <View style={styles.wrapperButton}>
            <TouchableOpacity
                onPress={() => {
                  setShowInput(true)
                }}
              >
                <Image source={require('../../assets/read/yes.png')} />
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => {
                  navigation.navigate('AddPages', { book })
                }}
              >
                <Image source={require('../../assets/read/no.png')} />
            </TouchableOpacity>
          </View>
        </View>
        :
         <View style={styles.wrapperInput}>
          <Text style={styles.label}>Add Notes</Text>
            <TextInput
              style={styles.input}
              placeholder="Add notes"
              value={note}
              onChangeText={(text) => setNote(text)}
              textAlignVertical='top'
            />
            <TouchableOpacity
                onPress={() => {
                  saveNotes();
                }}
              >
                <Image source={require('../../assets/read/next.png')} />
            </TouchableOpacity>
          </View> 
        }
      </SafeAreaView>
    </LinearGradient>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  wrapper: {
    alignItems: 'center',
    gap: 20,
    marginTop: 200
  },
  text: {
    color: '#fff',
    fontSize: 18
  },
  wrapperButton: {
    flexDirection: 'column',
    gap: 20,
  },
  wrapperInput: {
    marginTop: 20,
    alignItems: 'center',
    marginTop: 200
  },
  label: {
    fontSize: 16,
    color: '#e0d4ff',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#fff',
    color: '#000',
    padding: 10,
    borderRadius: 10,
    marginBottom: 16,
    height: 100,
    width: '100%',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
});

export default SessionScreen;
