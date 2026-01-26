import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  ImageBackground
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useGame } from '../context/GameContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';

const AddBookScreen = ({ navigation, route }) => {
  const { books, goals, addBook } = useGame();
  const editingMovie = route.params?.movie || null;

  const [form, setForm] = useState({
    title: '',
    author: '',
    totalPages: 0,
    currentPage: 0,
    image: null,
    notes: '',
    status: false, 
    toRead: new Date().toISOString(),
  });

  const pickPoster = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Allow access to photo library to add a poster');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 0.8,
    });

    if (!result.canceled) {
      setForm({ ...form, image: result.assets[0].uri });
    }
  };

  const handleSave = () => {
    if (!form.title.trim()) {
      Alert.alert('Error', 'Movie title is required!');
      return;
    }

    const bookData = {
      title: form.title.trim(),
      author: form.author.trim(),
      totalPages: form.totalPages.trim(),
      currentPage: form.currentPage.trim(),
      image: form.image,
    };

      addBook(bookData);
      navigation.navigate('Home');
  };

  console.log('form', form)

  return (
    <LinearGradient
                     colors={['#3d3a5aff', '#4b5664ff']}
                     style={{flex: 1}}
                   >
      <SafeAreaView style={{ flex: 1 }}>
        <Header navigation={navigation} type={true} />
        <ScrollView contentContainerStyle={styles.scrollContainer}>

          <Text style={styles.label}>Book Title</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter book title"
            placeholderTextColor="#999"
            value={form.title}
            onChangeText={(text) => setForm({ ...form, title: text })}
          />

          <Text style={styles.label}>Author</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter book name"
            keyboardType="numeric"
            value={form.author}
            onChangeText={(text) => setForm({ ...form, author: text })}
          />

          <Text style={styles.label}>Total Pages</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            value={form.totalPages}
            onChangeText={(text) => setForm({ ...form, totalPages: text })}
          />

          <Text style={styles.label}>Current Pages</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            value={form.currentPage}
            onChangeText={(text) => setForm({ ...form, currentPage: text })}
          />

          <TouchableOpacity onPress={pickPoster} style={styles.posterContainer}>
            {form.image ? (
              <Image source={{ uri: form.image }} style={styles.posterImage} />
            ) : (
              <View style={styles.posterPlaceholder}>
                <Image source={require('../../assets/placeholder.png')} style={styles.posterImage} />
              </View>
            )}
          </TouchableOpacity>

          
        </ScrollView>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Book</Text>
          </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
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
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  posterContainer: {
    alignSelf: 'center',
    marginTop: 10,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dashed',
  },
  posterImage: {
    width: 342,
    height: 168,
    resizeMode: 'cover',
  },
  posterPlaceholder: {
    width: 342,
    height: 168,
    justifyContent: 'center',
    alignItems: 'center',
  },
  posterText: {
    color: '#aaa',
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  saveButton: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
    marginHorizontal: 20,
  },
  saveButtonText: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default AddBookScreen;