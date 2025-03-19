import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  const handleNext = () => {
    navigation.navigate('WelcomeNext');
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/welcome.png')}
        style={styles.backgroundImage}
      >
        <View style={styles.overlay}>
          <View style={styles.contentContainer}>
            <View style={styles.titleBackground}>
              <Text style={[styles.title, { fontFamily: fonts.bold }]}>
                Big Fish Info
              </Text>
            </View>

            <View style={styles.textWrapper}>
              <Text style={[styles.welcomeText, { fontFamily: fonts.medium }]}>
                Dive into the World of Fishing with Big Fish Info!
              </Text>
              <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                Discover the ultimate fishing companion! Explore tips, track your catches, master quizzes, and personalize your profile. Ready to cast your line? Let’s get started!
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={[styles.nextButtonText, { fontFamily: fonts.bold }]}>Next</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2E7D32',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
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
  titleBackground: {
    backgroundColor: '#2E7D32',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    alignSelf: 'center', 
    marginBottom: 20, 
    maxWidth: width * 0.8, 
  },
  title: {
    fontSize: 36,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: '#B2DFDB',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  textWrapper: {
    marginTop: 40,
    alignItems: 'center',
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
  description: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  nextButton: {
    backgroundColor: '#8B4513',
    width: 200,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: width * 0.075,
    marginBottom: 40,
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
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default WelcomeScreen;
