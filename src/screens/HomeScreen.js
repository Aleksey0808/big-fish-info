import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground,
  Modal,
  TextInput,
  Animated,
} from 'react-native';
import { useFont } from '../context/FontContext';
import fishingTopics from '../helpers/topicFishing';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [modalVisible, setModalVisible] = useState(false);
  const [scrollY] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(scrollY, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [scrollY]);

  const renderCategoryItem = ({ item, index }) => {
    const translateY = scrollY.interpolate({
      inputRange: [0, 1],
      outputRange: [50, 0], 
    });

    return (
      <Animated.View style={[styles.categoryCard, { transform: [{ translateY }] }]}>
        <LinearGradient
        colors={['#60441a', '#6F4F1F', '#98671e']} 
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }} 
        end={{ x: 1, y: 0 }} 
      >
        <TouchableOpacity
          style={styles.woodenCategoryButton}
          onPress={() => navigation.navigate('TopicDetails', { category: item.category, data: item.data })}
        >
           <Image
            source={require('../../assets/elements/dragonfly.png')}
            style={styles.img}
          />
          <View
            style={styles.categoryImage}
          >
            <Text style={[styles.categoryText, { fontFamily: fonts.bold }]}>{item.category}</Text>
          </View>
        </TouchableOpacity>
        </LinearGradient>
      </Animated.View>
    );
  };

  return (
    
    <LinearGradient
      colors={['#0e6fa7', '#0e83c6', '#98671e']} 
      style={{ flex: 1, alignItems: 'center' }}
    >
      <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
        <Image
          source={require('../../assets/fisherman.png')}
          style={styles.fishermanImage}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <Text style={[styles.headerText, { fontFamily: fonts.regular }]}>Fishing Adventure Hub</Text>
  
      <AnimatedFlatList
        data={fishingTopics}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false} // Отключаем горизонтальный скролл
        numColumns={2}
        initialNumToRender={4} 
        maxToRenderPerBatch={4}
        windowSize={5} 
        style={{ flex: 1 }} 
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
  fishermanImage: {
    width: width * 0.6,
    height: height * 0.2,
    marginTop: 20,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 28,
    color: '#d48816', 
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#0c0e0d',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  listContainer: {
    paddingBottom: 20,
    alignItems: 'center',
  },
  categoryCard: {
    width: width * 0.45,
    height: 150,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientBackground: {
    width: width * 0.45,
    height: 150,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
  },
  woodenCategoryButton: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    borderWidth: 2,
    borderColor: '#D2B48C',
    overflow: 'hidden',
  },
  img: {
    position: 'absolute',
    height: 60,
    width: 60,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  categoryImage: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 5,
    borderRadius: 10,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default HomeScreen;