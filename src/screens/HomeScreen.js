// src/screens/HomeScreen.js

import React, { useState } from 'react';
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
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const CARD_WIDTH = (width - 90) / 3; 

const HomeScreen = ({ navigation }) => {
  const { books, goals } = useGame();

  const totalTime = books.reduce((sum, item) => sum + item.time, 0);
  const totalMap = books.map((item) => console.log(item));

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`; // всегда 2 цифры в секундах
  };
  // console.log('formatTime', formatTime(totalTime))
  // console.log('books', books)

  const today = dayjs().format('YYYY-MM-DD');

  const formatDate = (dateString) => {
    return dayjs(dateString).format('D MMMM YYYY');
  };

  const renderBook = ({ item }) => {
    const currentPage = Number(item.currentPage) || 0;
    const totalPages = Number(item.totalPages) || 1;

    const progressValue = totalPages > 0 ? currentPage / totalPages : 0;
    const progressPercent = Math.round(progressValue * 100);

    const isReadToday = item.toRead && dayjs(item.toRead).isSame(dayjs(), 'day');

    return(
      <View style={styles.card}>
        <TouchableOpacity
          onPress={() => navigation.navigate('ReadBook', { book: item })}
        >
          <Image
            source={{ uri: item.image || null }}
            style={styles.poster}
            defaultSource={require('../../assets/home/default.png')} 
            resizeMode="cover"
          />
        </TouchableOpacity>
        <Text style={styles.procent}>{progressPercent}%</Text>
      </View>
    )
    };

  return (
      <LinearGradient
          colors={['#3d3a5aff', '#4b5664ff']}
          style={{flex: 1}}
        >
      <SafeAreaView style={styles.container}> 
            <View style={styles.wrapper}>
              <View>
                <Text style={styles.title}>Today</Text>
                <Text style={[styles.text, {fontSize: 18}]}>{formatDate(today)}</Text>
              </View>
            </View>

            <View style={styles.wrapperCalendar}>

              <View style={styles.calendarRow}>
                {[...Array(7)].map((_, i) => {
                  const day = dayjs().subtract(6 - i, 'day');
                  const dayStr = day.format('YYYY-MM-DD');

                  const dayRead = books.some(book => 
                    book.toRead && dayjs(book.toRead).format('YYYY-MM-DD') === dayStr
                  );
                  return (
                    <View key={i} style={styles.dayItem}>
                      <Text style={styles.dayText}>{day.format('dd')}</Text>
                      <Image 
                        style={{height: 44, width: 44}}
                        source={dayRead 
                          ? require('../../assets/home/checkOff.png') 
                          : require('../../assets/home/check.png')
                        } 
                      />
                    </View>
                  );
                })}
              </View>
            </View>
              <View style={styles.goalWrapper}>
                <Text style={styles.goalTitle}>DAILY GOAL</Text>
                <View style={styles.wrapperTime}>
                  <Text style={styles.goalText}>{formatTime(totalTime)} / {goals.dailyTime}</Text>
                  <Text style={{color: '#574AB1', fontSize: 12, marginBottom: 4}}>min</Text>
                </View>
              </View>
              <FlatList
                data={books}
                renderItem={renderBook}
                keyExtractor={(item) => item.id}
                numColumns={3}
                columnWrapperStyle={styles.row}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListEmptyComponent={() => {
                  return(
                    <View style={styles.empty}>
                      <Text style={styles.emptyText}>No books yet</Text>
                      <Text style={styles.emptySub}>Add your first book</Text>
                    </View>
                  )
                }}
              />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 600,
    textAlign: 'center'
  },
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
    width: '100%'
  },
  text: {
    fontSize: 16,
    color: '#fff',
     textAlign: 'center'
  },
  wrapperCalendar: {
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 10,
    // alignItems: 'center',
    justifyContent: 'center'
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    color: '#333',
    fontSize: 16,
    marginBottom: 1,
  },
  goalWrapper: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  goalTitle: {
    color: '#574AB1',
    fontSize: 16
  },
  wrapperTime: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4
  },
  goalText: {
    color: '#574AB1',
    fontSize: 24,
    fontWeight: 900,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    marginTop: 20,
  },
  card: {
    width: CARD_WIDTH,
    marginHorizontal: 6,
    overflow: 'hidden', 
  },
  poster: {
    width: '100%',
    height: 160,
  },
  procent: {
    textAlign: 'center',
    // marginTop: 4,
    color: '#F9F9F9BF',
    fontSize: 14
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  emptyText: {
    fontSize: 24,
    color: '#aaa',
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 16,
    color: '#f9f9f9ff',
  },
});

export default HomeScreen;