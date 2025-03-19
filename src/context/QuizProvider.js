import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const QuizTrackerContext = createContext();

const QuizProvider = ({ children }) => {
  const [quizResults, setQuizResults] = useState([]);
  const [currentQuizState, setCurrentQuizState] = useState({ correctAnswers: 0, totalQuestions: 0 });

  useEffect(() => {
    const loadResults = async () => {
      try {
        const storedResults = await AsyncStorage.getItem('results');
        if (storedResults) setQuizResults(JSON.parse(storedResults));
      } catch (error) {
        console.error('Error loading quiz results from AsyncStorage:', error);
      }
    };

    loadResults();
  }, []);

  const saveQuizResult = async (quizId, correctAnswers, totalQuestions) => {
    try {
      const result = {
        quizId,
        correctAnswers,
        totalQuestions,
        percentage: Math.round((correctAnswers / totalQuestions) * 100),
        date: new Date().toISOString(),
      };

      const updatedResults = [...quizResults, result];
      setQuizResults(updatedResults);
      await AsyncStorage.setItem('results', JSON.stringify(updatedResults));
      resetCurrentQuizState();
    } catch (error) {
      console.error('Error saving quiz result to AsyncStorage:', error);
    }
  };

  const resetCurrentQuizState = () => {
    console.log('Resetting quiz state...');
    setCurrentQuizState({ correctAnswers: 0, totalQuestions: 0 });
  };

  const updateCurrentQuizState = (correctAnswers, totalQuestions) => {
    if (correctAnswers < 0 || totalQuestions <= 0) {
      console.error('Invalid state update:', { correctAnswers, totalQuestions });
      return;
    }
    setCurrentQuizState((prevState) => {
      const newState = { correctAnswers, totalQuestions };
      console.log('Updating quiz state:', newState);
      return newState;
    });
  };

  const getQuizStatistics = (quizId) => {
    const filteredResults = quizResults.filter((result) => result.quizId === quizId);
    const totalAttempts = filteredResults.length;
    const averagePercentage =
      totalAttempts > 0
        ? Math.round(
            filteredResults.reduce((sum, result) => sum + result.percentage, 0) / totalAttempts
          )
        : 0;

    return {
      totalAttempts,
      averagePercentage,
    };
  };

  return (
    <QuizTrackerContext.Provider
      value={{
        quizResults,
        currentQuizState,
        saveQuizResult,
        updateCurrentQuizState,
        resetCurrentQuizState,
        getQuizStatistics,
      }}
    >
      {children}
    </QuizTrackerContext.Provider>
  );
};

export default QuizProvider;
