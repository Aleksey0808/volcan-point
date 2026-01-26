// src/screens/ReadBookScreen.js

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ImageBackground,
  Dimensions,
  Image,
  ScrollView
} from 'react-native';
import { useGame } from '../context/GameContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import dayjs from 'dayjs';
import Header from '../components/Header';
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const ReadBookScreen = ({ navigation, route }) => {
  const { books, goals, updateBook, deleteBook } = useGame();
  const { book } = route.params
  const [showInfo, setShowInfo] = useState(false); 

  const currentPage = Number(book.currentPage) || 0;
  const totalPages = Number(book.totalPages) || 1;

  const progressValue = totalPages > 0 ? currentPage / totalPages : 0;
  console.log('book', book)

  const handleDeleteBook = () => {
    deleteBook(book.id)
  }

  const [seconds, setSeconds] = useState(0);       
  const [isRunning, setIsRunning] = useState(false); 
  const intervalRef = useRef(null);

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning((prev) => !prev);
  };

  const stopTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const saveReading = () => {
    const newTime = (book.time || 0) + seconds; 

    updateBook(book.id, {
      time: newTime,
    });

    stopTimer(); 
    navigation.navigate('Session', { book })
  };

  return (
    <LinearGradient
                             colors={['#3d3a5aff', '#4b5664ff']}
                             style={{flex: 1}}
                           >
      <SafeAreaView style={styles.container}> 
        <ScrollView 
          style={{flex: 1}}
          showsVerticalScrollIndicator={false}
          >
         <Header navigation={navigation} type={false} deleteBook={handleDeleteBook} />
         <View style={styles.card}>
          <View style={{flexDirection: 'row', gap: 10,}}>
          <Image 
            source={{ uri: book.image || null }}
            style={styles.poster}
            defaultSource={require('../../assets/home/default.png')} 
            resizeMode="contain"
            />
            <View style={styles.wrapper}>
              <Text style={styles.title}>{book.title}</Text>
              <Text style={styles.text}>{book.author}</Text>
              <View style={styles.progressContainer}>
                <Progress.Bar
                  progress={progressValue} 
                  width={220} 
                  height={10}
                  color="#5f1969ff" 
                  unfilledColor="#9b9b9bff" 
                  borderWidth={0} 
                  borderRadius={10} 
                  animated={true} 
                  
                />
            </View>
            </View>
            </View>
              {showInfo &&
                <View>
                  <Text style={styles.text}>Total Pages: {book.totalPages}</Text>
                  <Text style={styles.text}>Current Page: {book.currentPage}</Text>
                  <Text style={styles.text}>Notes: {book?.notes}</Text>
                </View>
              }
              <View style={styles.wrapperButton}>
                <Text style={styles.textInfo}>More Info</Text>
                <TouchableOpacity
                    onPress={() => setShowInfo(prev => !prev)}
                  >
                    <Image source={require('../../assets/home/info.png')} />
                </TouchableOpacity>
              </View>
         </View>
         <View style={styles.timeWrapper}>
            <Image source={require('../../assets/home/textTime.png')} />  
            <Text style={styles.textTime}>{formatTime(seconds)}</Text>
         </View>
         <View style={{width: '100%', alignItems: 'center', marginTop: 30, marginBottom: 20,}}>
          <TouchableOpacity
                disabled={isRunning}
                onPress={() => {
                  saveReading();
                }}
              >
                <Image source={require('../../assets/read/save.png')} />
            </TouchableOpacity>
          </View>
          </ScrollView>
         <View style={styles.tabContainer}>
          <View style={styles.tabWrapper}>
            <TouchableOpacity
              disabled={!isRunning}
              onPress={() => {
                toggleTimer();
              }}
            >
              <Image source={require('../../assets/tabMenu/pause.png')} />
          </TouchableOpacity>
          <TouchableOpacity
              style={{position: 'absolute', top: -30, backgroundColor: '#fff', borderRadius: 100, padding: 4}}
              disabled={isRunning}
              onPress={() => {
                toggleTimer();
              }}
            >
              {isRunning ?
                <Image source={require('../../assets/tabMenu/playActive.png')} />
                :
                <Image source={require('../../assets/tabMenu/play.png')} />
              }
              
          </TouchableOpacity>
          <TouchableOpacity
              onPress={() => {
                stopTimer();
              }}
            >
              <Image source={require('../../assets/tabMenu/stop.png')} />
          </TouchableOpacity>
          </View>
         </View>
         
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    // flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    gap: 20,
  },
  wrapper: {
    gap: 10,
  },
  poster: {
    width: 76,
    height: 117,
  },
  title: {
    color: '#574AB1',
    fontSize: 20,
    fontWeight: 600,
  },
  text: {
    color: '#574AB1',
    fontSize: 16,
    fontWeight: 600,
  },
  progressContainer: {
    alignItems: 'center',
  },
  wrapperButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    position: 'absolute',
    bottom: 4,
    right: 10
  },
  textInfo: {
    color: '#6C757D',
    fontSize: 12,
    fontWeight: 400
  },
  timeWrapper: {
    marginTop: 40,
    alignItems: 'center'
  },
  textTime: {
    color: '#fff',
    fontSize: 65,
    fontWeight: 700,
  },
  tabContainer: {
    alignItems: 'center',
    width: '100%',
    marginTop: 'auto',
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 6,
  },
  tabWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    gap: 160,
  },
});

export default ReadBookScreen;