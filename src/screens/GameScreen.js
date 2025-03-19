// GameScreen.js
import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Animated,
} from 'react-native';
import { QuizTrackerContext } from '../context/QuizProvider';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const GameScreen = ({ route, navigation }) => {
  const { quizData } = route.params;
  const {
    saveQuizResult,
    resetCurrentQuizState,
    updateCurrentQuizState,
  } = useContext(QuizTrackerContext);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [localQuizState, setLocalQuizState] = useState({
    correctAnswers: 0,
    totalQuestions: quizData.length,
  });

  const totalQuestions = quizData.length;
  const currentQuestion = quizData[currentQuestionIndex];
  const progress = Math.round((currentQuestionIndex / totalQuestions) * 100);

  useEffect(() => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
  }, [quizData]);

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setLocalQuizState((prevState) => ({
        ...prevState,
        correctAnswers: prevState.correctAnswers + 1,
      }));
    }
  };

  const handleNextPress = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      saveQuizResult(route.params.quizId, localQuizState.correctAnswers, totalQuestions);
      setIsQuizFinished(true);
    }
  };

  const handleRestartPress = () => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsQuizFinished(false);
  };

  const handleReturnToHomePress = () => {
    resetCurrentQuizState();
    navigation.navigate('Home');
  };

  const nextButtonAnim = new Animated.Value(1);
  const animateNextButton = () => {
    Animated.sequence([
      Animated.timing(nextButtonAnim, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(nextButtonAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  if (isQuizFinished) {
    return (
      <LinearGradient
        colors={['#0e6fa7', '#0e83c6', '#98671e']} 
        style={{flex: 1}}>
        <SafeAreaView style={styles.container}>
        <Header title="Quiz Completed" />
        <View style={styles.resultContainer}>
          <Text style={[styles.resultText, { fontFamily: 'bold' }]}>
            You scored {localQuizState.correctAnswers} out of {totalQuestions} (
            {totalQuestions > 0
              ? Math.round((localQuizState.correctAnswers / totalQuestions) * 100)
              : 0}
            %)
          </Text>
        </View>
        <View style={styles.wrapperButton}>
          <TouchableOpacity style={styles.restartButton} onPress={handleRestartPress}>
            <Text style={[styles.buttonText, { fontFamily: 'bold' }]}>Restart Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.homeButton} onPress={handleReturnToHomePress}>
            <Text style={[styles.buttonText, { fontFamily: 'bold' }]}>Return to Home</Text>
          </TouchableOpacity>
        </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
      <LinearGradient
        colors={['#0e6fa7', '#0e83c6', '#98671e']} 
          style={{flex: 1}}>
        <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={34} color="#16d020" />
        </TouchableOpacity>
        <Text style={[styles.header, { fontFamily: 'bold' }]}>
          Quiz Progress: {progress}%
        </Text>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <View style={styles.quizContainer}>
          <Text style={[styles.questionText, { fontFamily: 'regular' }]}>
            {currentQuestion.question}
          </Text>
          <FlatList
            data={currentQuestion.options}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  selectedOption === item &&
                    (item === currentQuestion.correctAnswer
                      ? styles.correctOption
                      : styles.incorrectOption),
                ]}
                onPress={() => handleOptionPress(item)}
                disabled={!!selectedOption}
              >
                <Text style={[styles.optionText, { fontFamily: 'regular' }]}>{item}</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.quizList}
          />
          {selectedOption && (
            <Animated.View style={{ transform: [{ scale: nextButtonAnim }] }}>
              <TouchableOpacity
                style={styles.nextButton}
                onPress={() => {
                  handleNextPress();
                  animateNextButton();
                }}
              >
                <Text style={[styles.buttonText, { fontFamily: 'bold' }]}>Next</Text>
              </TouchableOpacity>
            </Animated.View>
          )}
        </View>
        </SafeAreaView>
      </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 4,
  },
  header: {
    fontSize: 24,
    color: '#d48816', 
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#0c0e0d',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  backButton: {
    padding: 10,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  progressBarContainer: {
    height: 14,
    width: '100%',
    backgroundColor: '#D2B48C', 
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 30,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50', 
  },
  quizContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 20,
    color: '#5C4033', 
    textAlign: 'center',
    marginBottom: 20,
  },
  quizList: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
  },
  optionButton: {
    backgroundColor: '#FFF3E0', 
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    height: 140,
    width: 180,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D2B48C', 
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  optionText: {
    fontSize: 18,
    color: '#5C4033',
    textAlign: 'center',
    fontWeight: 700,
  },
  correctOption: {
    backgroundColor: '#4CAF50', 
  },
  incorrectOption: {
    backgroundColor: '#F44336', 
  },
  nextButton: {
    backgroundColor: '#8B4513', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    width: '80%',
    borderWidth: 2,
    borderColor: '#D2B48C',
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    textShadowColor: '#5C4033',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  resultContainer: {
    backgroundColor: '#FFF3E0',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#D2B48C',
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  resultText: {
    fontSize: 22,
    color: '#5C4033',
    textAlign: 'center',
    marginBottom: 15,
  },
  wrapperButton: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
    borderWidth: 2,
    borderColor: '#388E3C',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  homeButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
    borderWidth: 2,
    borderColor: '#D2B48C',
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});

export default GameScreen;