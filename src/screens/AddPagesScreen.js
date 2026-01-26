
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
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import SuccessfullyModal from '../components/SuccessfullyModal';
import LinearGradient from 'react-native-linear-gradient';

const AddPagesScreen = ({ navigation, route }) => {
  const { books, goals, updateBook } = useGame();
  const { book } = route.params;
  const [page1, setPage1] = useState(0);
  const [page2, setPage2] = useState(0);
  const [page3, setPage3] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

  const selectPage = Number(String(page1) + String(page2) + String(page3));

  const currentPage = Number(book.currentPage) || 0;
  const totalPages = Number(book.totalPages) || 0;

  const saveSession = () => {
    const newCurrentPage = currentPage + selectPage;
    if (newCurrentPage > totalPages) {
      return Alert.alert('The current number of pages cannot exceed the total number')
    }
    updateBook(book.id, {
      currentPage: newCurrentPage,
      toRead: new Date().toISOString(),
    });
    setModalVisible(true);
  };

  return (
   <LinearGradient
                 colors={['#3d3a5aff', '#4b5664ff']}
                 style={{flex: 1}}
               >
      <SafeAreaView style={styles.container}>
        <Header navigation={navigation} type={true} />

         <View style={styles.wrapper}>
            <Text style={styles.text}>What page did you reach?</Text>
            <View style={styles.containerPages}>
              <View style={styles.wrapperPages}>
                <TouchableOpacity
                    onPress={() => {
                      if (page1 > 8) return;
                      setPage1(prev => prev + 1)
                    }}
                  >
                    <Image source={require('../../assets/read/arrowTop.png')} />
                </TouchableOpacity>
                <Text style={styles.textPage}>{page1}</Text>
                <TouchableOpacity
                    onPress={() => {
                      if (page1 < 1) return;
                      setPage1(prev => prev - 1)
                    }}
                  >
                    <Image source={require('../../assets/read/arrowBottom.png')} />
                </TouchableOpacity>
              </View>
              <View style={styles.wrapperPages}>
                <TouchableOpacity
                    onPress={() => {
                      if (page2 > 8) return;
                      setPage2(prev => prev + 1)
                    }}
                  >
                    <Image source={require('../../assets/read/arrowTop.png')} />
                </TouchableOpacity>
                <Text style={styles.textPage}>{page2}</Text>
                <TouchableOpacity
                    onPress={() => {
                      if (page2 < 1) return;
                      setPage2(prev => prev - 1)
                    }}
                  >
                    <Image source={require('../../assets/read/arrowBottom.png')} />
                </TouchableOpacity>
              </View>
              <View style={styles.wrapperPages}>
                <TouchableOpacity
                    onPress={() => {
                      if (page3 > 8) return;
                      setPage3(prev => prev + 1)
                    }}
                  >
                    <Image source={require('../../assets/read/arrowTop.png')} />
                </TouchableOpacity>
                <Text style={styles.textPage}>{page3}</Text>
                <TouchableOpacity
                    onPress={() => {
                      if (page3 <1) return;
                      setPage3(prev => prev - 1)
                    }}
                  >
                    <Image source={require('../../assets/read/arrowBottom.png')} />
                </TouchableOpacity>
              </View>
            </View>
              <TouchableOpacity
                style={{marginTop: 20}}
                  onPress={() => {
                    saveSession()
                  }}
                >
                  <Image source={require('../../assets/read/save.png')} />
              </TouchableOpacity>
          </View>
          <SuccessfullyModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            navigation={navigation}
          />
      </SafeAreaView>
    </LinearGradient>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // alignItems: 'center',
  },
  wrapper: {
    alignItems: 'center',
    gap: 20,
    marginTop: 180
  },
  text: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 20,
  },
  containerPages: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  wrapperPages: {
    alignItems: 'center'
  },
  textPage: {
    color: '#fff',
    fontSize: 75,
    fontWeight: 700
  },
});

export default AddPagesScreen;
