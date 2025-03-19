// QuizScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import { useFont } from '../context/FontContext';
import {
  fishingBasicsQuiz, 
  fishingTechniquesQuiz, 
  fishSpeciesQuiz, 
  fishingGearQuiz, 
  fishingWeatherQuiz, 
  fishingEthicsQuiz
} from '../helpers/quizQuestions';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const QuizCategoryItem = ({ item, navigation, fonts }) => {
  const scaleAnim = new Animated.Value(1);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [scaleAnim]); 

  return (
    <TouchableOpacity
      style={styles.quizButton}
      onPress={() => navigation.navigate('Game', { quizData: item.data, quizId: item.id })}
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        {item.logo === 'basics' && (
          <Image
            source={require('../../assets/qiuz/basics.png')}
            style={styles.quizIcon}
          />
        )}
        {item.logo === 'techniques' && (
          <Image
            source={require('../../assets/qiuz/techniques.png')}
            style={styles.quizIcon}
          />
        )}
        {item.logo === 'species' && (
          <Image
            source={require('../../assets/qiuz/species.png')}
            style={styles.quizIcon}
          />
        )}
        {item.logo === 'gear' && (
          <Image
            source={require('../../assets/qiuz/gear.png')}
            style={styles.quizIcon}
          />
        )}
        {item.logo === 'weather' && (
          <Image
            source={require('../../assets/qiuz/weather.png')}
            style={styles.quizIcon}
          />
        )}
        {item.logo === 'ethics' && (
          <Image
            source={require('../../assets/qiuz/ethics.png')}
            style={styles.quizIcon}
          />
        )}
      </Animated.View>
      <Text style={[styles.quizText, { fontFamily: fonts.bold }]}>{item.name}</Text>
    </TouchableOpacity>
  );
};

const QuizScreen = ({ navigation }) => {
  const fonts = useFont();

  const quizzes = [
    { id: 'basics', name: 'Fishing Basics', logo: 'basics', data: fishingBasicsQuiz },
    { id: 'techniques', name: 'Techniques', logo: 'techniques', data: fishingTechniquesQuiz },
    { id: 'species', name: 'Fish Species', logo: 'species', data: fishSpeciesQuiz },
    { id: 'gear', name: 'Gear', logo: 'gear', data: fishingGearQuiz },
    { id: 'weather', name: 'Weather', logo: 'weather', data: fishingWeatherQuiz },
    { id: 'ethics', name: 'Ethics', logo: 'ethics', data: fishingEthicsQuiz },
  ];

  const renderCategory = ({ item }) => (
    <QuizCategoryItem item={item} navigation={navigation} fonts={fonts} />
  );

  return (
     <LinearGradient
        colors={['#0e6fa7', '#0e83c6', '#98671e']} 
         style={{flex: 1}}>
        <SafeAreaView style={styles.container}>
      <View style={styles.headerWrapper}>
        <Text style={[styles.headerText, { fontFamily: fonts.bold }]}>Fishing Quiz</Text>
        <Image
          source={require('../../assets/elements/tackle.png')}
          style={styles.headerImage}
        />
      </View>
      <FlatList
        data={quizzes}
        keyExtractor={(item) => item.id}
        renderItem={renderCategory}
        contentContainerStyle={styles.quizList}
      />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  headerWrapper: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  headerText: {
    fontSize: 28,
    color: '#d48816', 
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: '#0c0e0d',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  headerImage: {
    height: 80,
    width: 80,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  quizList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingBottom: 20,
  },
  quizButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF3E0', 
    padding: 15,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D2B48C', 
    height: 150,
    width: 150,
    gap: 10,
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  quizText: {
    fontSize: 14,
    color: '#5C4033', 
    textAlign: 'center',
  },
  quizIcon: {
    height: 50,
    width: 50,
    resizeMode: 'contain',
  },
});

export default QuizScreen;