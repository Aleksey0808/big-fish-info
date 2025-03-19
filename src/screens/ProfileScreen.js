import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Modal,
  TextInput,
  Alert,
  FlatList,
  ScrollView,
  Linking
} from 'react-native';
import { UserContext } from '../context/UserProvider';
import { useFont } from '../context/FontContext';
import { Feather } from '@expo/vector-icons';
import { FishingNotesContext } from '../context/FishingNotesContext';
import { QuizTrackerContext } from '../context/QuizProvider';
import * as ImagePicker from 'react-native-image-picker';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const PRESET_AVATARS = [
  { id: '1', source: require('../../assets/avatars/1.png') },
  { id: '2', source: require('../../assets/avatars/2.png') },
  { id: '3', source: require('../../assets/avatars/3.png') },
  { id: '4', source: require('../../assets/avatars/4.png') },
  { id: '5', source: require('../../assets/avatars/5.png') },
];

const ProfileScreen = ({ navigation }) => {
  const { user, updateProfile, resetProfile } = useContext(UserContext);
  const fonts = useFont();
  const { fishingNotes } = useContext(FishingNotesContext);
  const { quizResults } = useContext(QuizTrackerContext);

  const [modalVisible, setModalVisible] = useState(false);
  const [editName, setEditName] = useState(user.name || 'Guest');
  const [editGear, setEditGear] = useState(user.gear || '');
  const [editFavoriteSpot, setEditFavoriteSpot] = useState(user.favoriteSpot || '');
  const [editFishingTrips, setEditFishingTrips] = useState(user.fishingTrips?.toString() || '0');
  const [editAvatar, setEditAvatar] = useState(null);

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://gitfitzz.top/bigfishbonanza-policy');
  };

  const totalCatch = fishingNotes.length || 0;
  const quizStats = quizResults.reduce((acc, result) => {
    const { quizId, percentage } = result;
    if (!acc[quizId]) {
      acc[quizId] = { totalPercentage: 0, count: 0 };
    }
    acc[quizId].totalPercentage += percentage;
    acc[quizId].count += 1;
    return acc;
  }, {});
  
  const quizStatsAverages = {
    basics: quizStats['basics'] ? Math.round(quizStats['basics'].totalPercentage / quizStats['basics'].count) : 0,
    techniques: quizStats['techniques'] ? Math.round(quizStats['techniques'].totalPercentage / quizStats['techniques'].count) : 0,
    species: quizStats['species'] ? Math.round(quizStats['species'].totalPercentage / quizStats['species'].count) : 0,
    gear: quizStats['gear'] ? Math.round(quizStats['gear'].totalPercentage / quizStats['gear'].count) : 0,
    weather: quizStats['weather'] ? Math.round(quizStats['weather'].totalPercentage / quizStats['weather'].count) : 0,
    ethics: quizStats['ethics'] ? Math.round(quizStats['ethics'].totalPercentage / quizStats['ethics'].count) : 0,
  };

  useEffect(() => {
    setEditName(user.name || 'Guest');
    setEditGear(user.gear || '');
    setEditFavoriteSpot(user.favoriteSpot || '');
    setEditFishingTrips(user.fishingTrips?.toString() || '0');
  }, [user]);

  const handleChooseAvatarFromGallery = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
      maxWidth: 300,
      maxHeight: 300,
    };
  
    ImagePicker.launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('Error', 'Failed to pick image: ' + response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        setEditAvatar({ uri: uri }); 
      }
    });
  };

  const handleChoosePresetAvatar = (avatar) => {
    setEditAvatar({ local: avatar.source, id: avatar.id });
  };

  const openEditForm = () => {
    setEditName(user.name || 'Guest');
    setEditGear(user.gear || '');
    setEditFavoriteSpot(user.favoriteSpot || '');
    setEditFishingTrips(user.fishingTrips?.toString() || '0');
    setEditAvatar(null);
    setModalVisible(true);
  };

  const handleSaveProfile = () => {
    if (!editName.trim() || !editGear.trim() || !editFavoriteSpot.trim() || !editFishingTrips.trim()) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }
    const trips = parseInt(editFishingTrips, 10);
    if (isNaN(trips) || trips < 0) {
      Alert.alert('Error', 'Please enter a valid number of fishing trips!');
      return;
    }
  
    const updatedProfile = {
      name: editName,
      gear: editGear,
      favoriteSpot: editFavoriteSpot,
      fishingTrips: trips,
      avatar: editAvatar
        ? editAvatar.uri
          ? { uri: editAvatar.uri } 
          : { local: editAvatar.local, id: editAvatar.id } 
        : user.avatar,
    };
  
    updateProfile(updatedProfile); 
    setModalVisible(false);
    console.log('Updated profile:', updatedProfile); 
  };

  const handleResetProfile = () => {
    resetProfile(); 
    setModalVisible(false);
  };

  return (
    
    <ScrollView contentContainerStyle={styles.scrollContainer}>
       <LinearGradient
          colors={['#0e6fa7', '#0e83c6', '#98671e']} 
          style={{ flex: 1 }}>
            <SafeAreaView style={styles.container}> 
            <View style={styles.wrapper}>
              <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Feather name="arrow-left" size={34} color="#16d020" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.privacy}
                onPress={handlePrivacyPolicy}>
                <Image
                source={require('../../assets/privacy.png')}
                style={styles.privacyIcon}
                resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
       
        <Image
          source={user.avatar.uri ? { uri: user.avatar.uri } : user.avatar.local}
          style={styles.avatar}
          resizeMode="contain"
        />

        <Text style={[styles.headerText, { fontFamily: fonts.bold }]}>Profile</Text>

        <View style={styles.profileCard}>
          <View style={styles.section}>
            <Feather name="user" size={20} color="#5C4033" style={styles.icon} />
            <Text style={[styles.profileText, { fontFamily: fonts.bold }]}>Name: {user.name}</Text>
          </View>
          <View style={styles.section}>
            <Feather name="anchor" size={20} color="#5C4033" style={styles.icon} />
            <Text style={[styles.profileText, { fontFamily: fonts.regular }]}>Gear: {user.gear || 'Not specified'}</Text>
          </View>
          <View style={styles.section}>
            <Feather name="map-pin" size={20} color="#5C4033" style={styles.icon} />
            <Text style={[styles.profileText, { fontFamily: fonts.regular }]}>
              Favorite Spot: {user.favoriteSpot || 'Not specified'}
            </Text>
          </View>
          <View style={styles.section}>
            <Feather name="calendar" size={20} color="#5C4033" style={styles.icon} />
            <Text style={[styles.profileText, { fontFamily: fonts.regular }]}>
              Fishing Trips: {user.fishingTrips || 0}
            </Text>
          </View>
        </View>

        <View style={styles.statsCard}>
          <Text style={[styles.statsHeader, { fontFamily: fonts.bold }]}>Fishing Stats</Text>
          <View style={styles.section}>
            <FontAwesome5 name="fish" size={20} color="#5C4033" style={styles.icon} />
            <Text style={[styles.statsText, { fontFamily: fonts.regular }]}>
              Total Catch: {totalCatch} fish
            </Text>
          </View>
          <TouchableOpacity
            style={styles.viewNotesButton}
            onPress={() => navigation.navigate('FishingNotes')}
          >
            <Text style={[styles.viewNotesText, { fontFamily: fonts.bold }]}>View Notes</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quizCard}>
          <Text style={[styles.statsHeader, { fontFamily: fonts.bold }]}>Quiz Achievements</Text>
          <FlatList
            data={Object.entries(quizStatsAverages)}
            keyExtractor={(item) => item[0]}
            renderItem={({ item }) => (
              <View style={styles.section}>
                <Feather name="award" size={20} color="#5C4033" style={styles.icon} />
                <Text style={[styles.statsText, { fontFamily: fonts.regular }]}>
                  {item[0].charAt(0).toUpperCase() + item[0].slice(1)}: {item[1]}%
                </Text>
              </View>
            )}
            contentContainerStyle={styles.quizList}
          />
        </View>

        <TouchableOpacity style={styles.editButton} onPress={openEditForm}>
          <Text style={[styles.editButtonText, { fontFamily: fonts.bold }]}>Edit Profile</Text>
        </TouchableOpacity>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <ScrollView contentContainerStyle={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={[styles.modalTitle, { fontFamily: fonts.bold }]}>Edit Profile</Text>

              <View style={styles.avatarPreviewContainer}>
              <Image
                source={editAvatar?.uri ? { uri: editAvatar.uri } : editAvatar?.local || user.avatar.local}
                style={styles.avatarPreview}
                resizeMode="contain"
              />
                <View style={styles.avatarButtons}>
                  <TouchableOpacity style={styles.chooseAvatarButton} onPress={handleChooseAvatarFromGallery}>
                    <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>From Gallery</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={[styles.avatarSectionTitle, { fontFamily: fonts.bold }]}>Choose Preset Avatar</Text>
              <FlatList
                horizontal
                data={PRESET_AVATARS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.presetAvatarButton,
                      editAvatar?.id === item.id && styles.selectedPresetAvatar,
                    ]}
                    onPress={() => handleChoosePresetAvatar(item)}
                  >
                    <Image source={item.source} style={styles.presetAvatar} resizeMode="contain" />
                  </TouchableOpacity>
                )}
                contentContainerStyle={styles.presetAvatarList}
              />

              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#6B8290"
                value={editName}
                onChangeText={setEditName}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your gear (e.g., Spinning Rod, Fly Rod)"
                placeholderTextColor="#6B8290"
                value={editGear}
                onChangeText={setEditGear}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your favorite spot"
                placeholderTextColor="#6B8290"
                value={editFavoriteSpot}
                onChangeText={setEditFavoriteSpot}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter number of fishing trips"
                placeholderTextColor="#6B8290"
                value={editFishingTrips}
                onChangeText={setEditFishingTrips}
                keyboardType="numeric"
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
                  <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                  <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={handleResetProfile}>
                  <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>Reset</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </Modal>
        </SafeAreaView>
      </LinearGradient>
    </ScrollView>
    
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#E0F7FA',
  },
  container: {
    flex: 1,
    // paddingHorizontal: 15,
    alignItems: 'center',
  },
  wrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  privacyIcon: {
    height: 40,
    width: 40,
    resizeMode: 'contain',
  },
  backButton: {
    padding: 10,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 90,
    marginTop: 20,
    marginBottom: 10,
  },
  avatarPreviewContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarPreview: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#D2B48C',
    marginBottom: 10,
  },
  avatarButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  chooseAvatarButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  avatarSectionTitle: {
    fontSize: 16,
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: '#B2DFDB',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  presetAvatarList: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  presetAvatarButton: {
    marginHorizontal: 5,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#D2B48C',
    padding: 5,
  },
  presetAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  selectedPresetAvatar: {
    borderColor: '#4CAF50',
    borderWidth: 3,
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
  profileCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
    width: '90%',
  },
  statsCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
    width: '90%',
  },
  quizCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
    width: '90%',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  icon: {
    marginRight: 10,
  },
  profileText: {
    fontSize: 16,
    color: '#5C4033',
    marginBottom: 5,
  },
  statsHeader: {
    fontSize: 20,
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: '#B2DFDB',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  statsText: {
    fontSize: 16,
    color: '#5C4033',
  },
  quizList: {
    paddingBottom: 10,
  },
  viewNotesButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#D2B48C',
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  viewNotesText: {
    color: '#FFFFFF',
    fontSize: 16,
    textShadowColor: '#5C4033',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  editButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 6,
    shadowColor: '#5C4033',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
    alignItems: 'center',
    marginBottom: 20, 
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    textShadowColor: '#5C4033',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  modalContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingVertical: 20,
  },
  modalContent: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    elevation: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  modalTitle: {
    fontSize: 20,
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#B2DFDB',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  input: {
    backgroundColor: '#E0F7FA',
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    color: '#5C4033',
    borderWidth: 1,
    borderColor: '#5AC8B0',
    marginBottom: 15,
    fontFamily: 'regular',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  cancelButton: {
    backgroundColor: '#F44336',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ProfileScreen;