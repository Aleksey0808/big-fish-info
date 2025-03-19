
import { AppState, View, Image, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import WelcomeNextScreen from "./src/screens/WelcomeNextScreen";
import HomeScreen from "./src/screens/HomeScreen";
import TopicDetailsScreen from "./src/screens/TopicDetailsScreen";
import FishingNotesScreen from "./src/screens/FishingNotesScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import QuizScreen from "./src/screens/QuizScreen";
import GameScreen from "./src/screens/GameScreen";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import QuizProvider from "./src/context/QuizProvider";
import UserProvider from "./src/context/UserProvider";
import { FishingNotesProvider } from './src/context/FishingNotesContext';
import { MaterialIcons, AntDesign, Entypo, FontAwesome } from '@expo/vector-icons/';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const homeIcon = require("./assets/tab/home.png");
const quiz = require("./assets/tab/quiz.png");
const note = require("./assets/tab/note.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconColor = focused ? '#6F4F1F' : '#B0B0B0';

          if (route.name === "Home") {
            icon = homeIcon;
          } else if (route.name === "Quiz") {
            icon = quiz;
          } else if (route.name === "FishingNotes") {
            icon = note;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconColor }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="FishingNotes" component={FishingNotesScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Quiz" component={QuizScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {
  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <FishingNotesProvider>
    <FontProvider>
      <QuizProvider>
        <UserProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="WelcomeNext" component={WelcomeNextScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="TopicDetails" component={TopicDetailsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Tab.Screen name="FishingNotes" component={FishingNotesScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      </UserProvider>
      </QuizProvider>
    </FontProvider>
    </FishingNotesProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1C1C1D", 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    position: "absolute",
    height: 70,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconWrapper: {
    borderTopWidth: 1,
    borderTopColor: '#4B576B',
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
    width: 30,
    height: 30,
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
});
