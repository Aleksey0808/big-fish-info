import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';
import LinearGradient from 'react-native-linear-gradient';

const WelcomeNextScreen = ({ navigation }) => {
  const fonts = useFont();

  const handleNext = () => {
    navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={require('../../assets/welcome.png')}
      style={styles.backgroundImage}
    >
      <LinearGradient
        colors={['rgba(28, 37, 38, 0.46)', 'rgba(45, 56, 57, 0.38)', 'rgba(15, 20, 25, 0.26)']}
        style={styles.overlay}
      >
        <View style={styles.contentContainer}>
          <View style={styles.textWrapper}>
            <Text style={[styles.welcomeText, { fontFamily: fonts.medium }]}>
              Your Fishing Adventure Begins Here!
            </Text>
            <View style={styles.descriptionContainer}>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
              Big Fish Info  is your go-to app for everything fishing! Whether you're a beginner or a seasoned angler, our app offers:
              </Text>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                {'\n\n'}
                - <Text style={[styles.highlight, styles.expertTips]}>Expert Tips & Tricks</Text>: Learn the best techniques to catch more fish.
              </Text>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                {'\n'}- <Text style={styles.highlight}>Fishing Notes</Text>: Track your trips, catches, and favorite spots with ease.
              </Text>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                {'\n'}- <Text style={styles.highlight}>Interactive Quizzes</Text>: Test your knowledge and become a fishing pro!
              </Text>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                {'\n'}- <Text style={styles.highlight}>Personalized Profile</Text>: Customize your avatar and showcase your fishing journey.
              </Text>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                {'\n\n'}Join a community of fishing enthusiasts and start your journey today!
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={[styles.nextButtonText, { fontFamily: fonts.bold }]}>Start</Text>
        </TouchableOpacity>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 50,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  textWrapper: {
    alignItems: 'center',
    marginTop: height * 0.1,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  descriptionContainer: {
    alignItems: 'center',
  },
  description: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  highlight: {
    fontWeight: 'bold',
    color: '#8B4513',
  },
  expertTips: {
    marginLeft: 20, 
  },
  nextButton: {
    backgroundColor: '#8B4513',
    width: 200,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: width * 0.075,
    marginTop: 40,
    marginBottom: 60,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  nextButtonText: {
    fontSize: 18,
    color: '#FFF',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default WelcomeNextScreen;