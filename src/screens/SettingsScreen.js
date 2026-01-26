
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
  Linking,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import SuccessfullyModal from '../components/SuccessfullyModal';
import LinearGradient from 'react-native-linear-gradient';

const SettingsScreen = ({ navigation }) => {
  const [counter, setCounter] = useState(0);
  const { books, goals, updateGoals } = useGame();
  const [selectGoal, setSelectGoal] = useState('page');
  const [modalVisible, setModalVisible] = useState(false);
  // console.log('goals', goals)

  const handleTermsPress = () => {
      Linking.openURL('https://playland.icu/roadpoint-policy');
    };

  const handleSave = () => {
    if (selectGoal === 'page') {
    updateGoals({
      dailyPages: counter
    });
    setModalVisible(true);
  } else if (selectGoal === 'time') {
    updateGoals({
      dailyTime: counter
    })
    setModalVisible(true);
  }
  };

  return (
    <LinearGradient
              colors={['#3d3a5aff', '#4b5664ff']}
              style={{flex: 1}}
            >
      <SafeAreaView style={styles.container}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
          style={{flex: 1}}
          >
        <Text style={styles.title}>Set Your Daily Goal</Text>
        <View style={styles.containerGoal}>
          <View style={styles.switchedWrapper}>
          {selectGoal === 'time' ?
            <TouchableOpacity 
              style={styles.switchedButton}
              onPress={() => {
                setSelectGoal('page');
                setCounter(0);
              }}
            >
              <Text style={styles.text}>Time</Text>
            </TouchableOpacity>
            :
            <View style={styles.emptyButton}></View>
            }
            {selectGoal === 'page' ?
              <TouchableOpacity 
                style={styles.switchedButton}
                onPress={() => {
                  setSelectGoal('time');
                  setCounter(0);
                }}
              >
                <Text style={styles.text}>Pages</Text>
              </TouchableOpacity>
              :
              <View style={styles.emptyButton}></View>
              }
              
          </View>
          <View style={styles.wrapperGoal}>
            <TouchableOpacity 
              onPress={() => {
                if (counter < 1) return;
                setCounter(prev => prev - 1)
              }}
            >
              <Image source={require('../../assets/settings/minus.png')} />
            </TouchableOpacity>
            <Text style={styles.textGoal}>{counter}</Text>
            <TouchableOpacity
              onPress={() => {
                if (counter > 99) return;
                setCounter(prev => prev + 1)
              }} 
            >
              <Image source={require('../../assets/settings/plus.png')} />
            </TouchableOpacity>
          </View>
          <Text style={styles.text}>{selectGoal === 'page' ? 'pages' : 'minutes'}</Text>
        </View>
          <TouchableOpacity 
            style={styles.saveButton}
            onPress={() => {
              handleSave();
            }}
            >
              <Image source={require('../../assets/settings/save.png')} />
            </TouchableOpacity>
        <View style={styles.wrapper}>
          <TouchableOpacity onPress={() => navigation.navigate('AddBook')}>
            <Image source={require('../../assets/settings/addBook.png')} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleTermsPress}>
            <Image source={require('../../assets/settings/privacy.png')} />
          </TouchableOpacity>
        </View>
        <SuccessfullyModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            navigation={navigation}
          />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    textAlign: 'center',
    marginTop: 20,
    gap: 20,
  },
  text: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 500
  },
  wrapper: {
    padding: 20,
    gap: 10,
    marginTop: 20,
  },
  containerGoal: {
    backgroundColor: '#3fb309ff',
    borderRadius: 16,
    padding: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  switchedWrapper: {
    backgroundColor: '#AB4AC9',
    borderRadius: 64,
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  switchedButton: {
    backgroundColor: '#7F33BD',
    borderRadius: 64,
    padding: 10,
    width: '50%',
  },
  emptyButton: {
    padding: 10,
    width: '50%',
  },
  wrapperGoal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
  textGoal: {
    fontSize: 52,
    color: '#600F83',
    fontWeight: 600
  },
  saveButton: {
    marginTop: 20,
  },
});

export default SettingsScreen;
