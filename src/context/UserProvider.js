import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PRESET_AVATARS_MAP = {
  '1': require('../../assets/avatars/1.png'),
  '2': require('../../assets/avatars/2.png'),
  '3': require('../../assets/avatars/3.png'),
  '4': require('../../assets/avatars/4.png'),
  '5': require('../../assets/avatars/5.png'),
};

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Guest',
    gear: '',
    favoriteSpot: '',
    fishingTrips: 0,
    avatar: { local: PRESET_AVATARS_MAP['1'], id: '1' }, 
  });

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('userProfile');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser({
            ...parsedUser,
            avatar: parsedUser.avatar.uri
              ? { uri: parsedUser.avatar.uri } 
              : parsedUser.avatar.id && PRESET_AVATARS_MAP[parsedUser.avatar.id]
              ? { local: PRESET_AVATARS_MAP[parsedUser.avatar.id], id: parsedUser.avatar.id } 
              : { local: PRESET_AVATARS_MAP['1'], id: '1' },
          });
          console.log('Loaded user data:', parsedUser); 
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };
    loadUserData();
  }, []);

  useEffect(() => {
    const saveUserData = async () => {
      try {
        const userToSave = {
          name: user.name,
          gear: user.gear,
          favoriteSpot: user.favoriteSpot,
          fishingTrips: user.fishingTrips,
          avatar: user.avatar.uri
            ? { uri: user.avatar.uri } 
            : { id: user.avatar.id }, 
        };
        await AsyncStorage.setItem('userProfile', JSON.stringify(userToSave));
        console.log('Saved user data:', userToSave); 
      } catch (error) {
        console.error('Error saving user data:', error);
      }
    };
    saveUserData();
  }, [user]);

  const updateProfile = (newData) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...newData,
    }));
  };

  const resetProfile = () => {
    setUser({
      name: 'Guest',
      gear: '',
      favoriteSpot: '',
      fishingTrips: 0,
      avatar: { local: PRESET_AVATARS_MAP['1'], id: '1' },
    });
  };

  return (
    <UserContext.Provider value={{ user, updateProfile, resetProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;