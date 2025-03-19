import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useFont } from '../context/FontContext';

const Header = ({ title, like, onFavoritePress, isFavorite, icon }) => {
  const navigation = useNavigation();
   const fonts = useFont('isFavorite', isFavorite);

  return (
    <View style={styles.container}>
      {icon ? 
      <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
      <AntDesign name="close" size={26} color="black" />
     </TouchableOpacity>
     :
     <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
     <Icon name="arrow-back" size={26} color={'#fff'} />
    </TouchableOpacity>
      }
      <Text style={[styles.title, { fontFamily: fonts.regular }]}>{title}</Text>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 15,
    backgroundColor: '#1C1C1D', 
  },
  closeButton: {
    position: 'absolute',
    left: 20,
    padding: 10,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    padding: 10,
  },
  favoriteButton: {
    position: 'absolute',
    right: 20,
    padding: 10,
  },
  title: { 
    marginLeft: 60,
    fontSize: 22, 
    fontWeight: 'bold',
    color: '#fff',
  },
  favoriteIcon: { 
    resizeMode: 'cover', 
},
});

export default Header;
