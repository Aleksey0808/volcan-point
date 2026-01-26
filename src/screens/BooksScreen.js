// src/screens/BooksScreen.js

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
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const CARD_WIDTH = (width - 90) / 3; 

const BooksScreen = ({ navigation }) => {
  const { books, goals } = useGame();

  const renderBook = ({ item }) => {
    const currentPage = Number(item.currentPage) || 0;
    const totalPages = Number(item.totalPages) || 1;

    const progressValue = totalPages > 0 ? currentPage / totalPages : 0;
    const progressPercent = Math.round(progressValue * 100);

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
    marginTop: 4,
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

export default BooksScreen;