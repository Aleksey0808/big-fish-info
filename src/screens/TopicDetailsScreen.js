// TopicDetailsScreen.js
import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { Feather } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const TopicDetailsScreen = ({ route, navigation }) => {
  const { category, data } = route.params; 
  const fonts = useFont();

  const renderTopicItem = ({ item }) => (
    <View style={styles.topicCard}>
      <Text style={[styles.topicTitle, { fontFamily: fonts.bold }]}>{item.title}</Text>
      <Text style={[styles.topicContent, { fontFamily: fonts.regular }]}>{item.content}</Text>
    </View>
  );

  return (
      <LinearGradient
        colors={['#0e6fa7', '#0e83c6', '#98671e']} 
        style={{ flex: 1}}>
        <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Feather name="arrow-left" size={34} color="#16d020" />
      </TouchableOpacity>

      <Text style={[styles.headerText, { fontFamily: fonts.bold }]}>{category}</Text>

      <FlatList
        data={data}
        renderItem={renderTopicItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    paddingHorizontal: 15,
  },
  backButton: {
    padding: 10,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  headerText: {
    fontSize: 28,
    color: '#d48816', 
    textAlign: 'center',
    marginVertical: 20,
    textShadowColor: '#0c0e0d',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  listContainer: {
    paddingBottom: 20,
  },
  topicCard: {
    backgroundColor: '#FFF3E0', 
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: '#D2B48C', 
  },
  topicTitle: {
    fontSize: 20,
    color: '#2E7D32',
    marginBottom: 10,
    textAlign: 'center',
    textShadowColor: '#B2DFDB',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  topicContent: {
    fontSize: 16,
    color: '#5C4033',
    lineHeight: 22,
  },
});

export default TopicDetailsScreen;