import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  TouchableWithoutFeedback,
  ImageBackground,
  Pressable
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const WelcomeScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Welcome to Book Tracker!',
      image: require('../../assets/welcome/img1.png'),
      text: 'Keep your personal library, track your progress, and get inspired to read more.',
    },
    {
      title: 'Follow Your Reading',
      image: require('../../assets/welcome/img2.png'),
      text: 'Add books, update the page you’re on, and watch your progress bar grow.',
    },
    {
      title: 'See Your Reading Journey',
      image: require('../../assets/welcome/img3.png'),
      text: 'How many books did you finish? How many pages are left? Book Tracker keeps it all for you.',
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep(prev => prev + 1);
    } else {
      navigation.replace('Home');
    }
  };

  return (
    <Pressable onPress={handleNext} style={{ flex: 1 }}>
        <LinearGradient
          colors={['#3d3a5aff', '#4b5664ff']}
          style={styles.backgroundImg}
        >
      <ScrollView
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
        pointerEvents="box-none"
      >
        
        <Text style={styles.stepTitle}>{stepsData[step].title}</Text>

        <Image source={stepsData[step].image} style={styles.stepImage} />

        <Text style={styles.stepText}>{stepsData[step].text}</Text>

        <View style={styles.dotsContainer}>
          {stepsData.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, step === index && styles.activeDot]}
            />
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  stepTitle: {
    fontSize: 36,
    color: '#fff',
    textAlign: 'center',
    marginTop: 40,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  stepImage: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginVertical: 40,
  },
  stepText: {
    fontSize: 22,
    color: '#e0d4ff',
    textAlign: 'center',
    // lineHeight: 32,
    opacity: 0.95,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 40,
    alignItems: 'center'
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ffffffff',
  },
  activeDot: {
    backgroundColor: '#5264CB',
    width: 11,
    height: 11,
  },
  skipButton: {
    alignItems: 'center',
    marginBottom: 40,
  },
  skipText: {
    color: '#fff',
    fontSize: 17,
    opacity: 0.8,
  },
});

export default WelcomeScreen;