import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
  Dimensions,
  Modal,
  Image,
  Animated,
  Easing,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { FishingNotesContext } from '../context/FishingNotesContext';
import { Feather } from '@expo/vector-icons';
import DatePicker from 'react-native-date-picker';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const FishingNotesScreen = ({ navigation }) => {
  const fonts = useFont();
  const { fishingNotes, addFishingNote, editFishingNote, deleteFishingNote } = useContext(FishingNotesContext);

  const [date, setDate] = useState(null);
  const [gear, setGear] = useState('');
  const [catchType, setCatchType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [location, setLocation] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const formatDate = (dateObj) => {
    if (!dateObj) return '';
    return dateObj.toISOString().split('T')[0];
  };

  const openForm = (note = null) => {
    if (note) {
      setDate(new Date(note.date));
      setGear(note.gear);
      setCatchType(note.catchType);
      setQuantity(note.quantity.toString());
      setLocation(note.location);
      setEditingNoteId(note.id);
    } else {
      setDate(null);
      setGear('');
      setCatchType('');
      setQuantity('');
      setLocation('');
      setEditingNoteId(null);
    }
    setShowDatePicker(false);
    setModalVisible(true);
  };

  const handleSaveNote = () => {
    if (!date) {
      Alert.alert('Error', 'Please select a date!');
      return;
    }
    const formattedDate = formatDate(date);
    if (editingNoteId) {
      const success = editFishingNote(editingNoteId, formattedDate, gear, catchType, quantity, location);
      if (!success) {
        Alert.alert('Error', 'All fields are required!');
        return;
      }
    } else {
      const success = addFishingNote(formattedDate, gear, catchType, quantity, location);
      if (!success) {
        Alert.alert('Error', 'All fields are required!');
        return;
      }
    }
    setModalVisible(false);
  };

  const handleDeleteNote = (id) => {
     deleteFishingNote(id)
  };

  const rotation = new Animated.Value(0);

  const animatedStyle = {
    transform: [
      {
        rotate: rotation.interpolate({
          inputRange: [0, 1],
          outputRange: ['-10deg', '10deg'],
        }),
      },
    ],
  };

  React.useEffect(() => {
    const startAnimation = () => {
      rotation.setValue(0);
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotation, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(rotation, {
            toValue: 0,
            duration: 1000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    if (!modalVisible) {
      startAnimation();
    } else {
      rotation.stopAnimation();
      rotation.setValue(0);
    }
  }, [modalVisible]);

  const renderNoteItem = ({ item }) => (
    <View style={styles.noteCard}>
      <Animated.Image
        source={require('../../assets/elements/fishingRod.png')}
        style={[styles.img, animatedStyle]}
      />
      <View style={styles.noteContent}>
        <Text style={[styles.noteText, { fontFamily: fonts.bold }]}>Date: {item.date}</Text>
        <Text style={[styles.noteText, { fontFamily: fonts.regular }]}>Gear: {item.gear}</Text>
        <Text style={[styles.noteText, { fontFamily: fonts.regular }]}>Catch: {item.catchType}</Text>
        <Text style={[styles.noteText, { fontFamily: fonts.regular }]}>Quantity: {item.quantity}</Text>
        <Text style={[styles.noteText, { fontFamily: fonts.regular }]}>Location: {item.location}</Text>
      </View>
      <View style={styles.noteActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => openForm(item)}>
          <Feather name="edit" size={20} color="#4CAF50" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleDeleteNote(item.id)}>
          <Feather name="trash-2" size={20} color="#F44336" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#0e6fa7', '#0e83c6', '#98671e']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={34} color="#16d020" />
        </TouchableOpacity>
        <View style={styles.wrapper}>
          <Text style={[styles.headerText, { fontFamily: fonts.bold }]}>Fishing Notes</Text>
          <Image source={require('../../assets/elements/fish.png')} style={styles.img} />
        </View>

        <FlatList
          data={fishingNotes}
          renderItem={renderNoteItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { fontFamily: fonts.regular }]}>
              No fishing notes yet. Add your first one!
            </Text>
          }
        />

        <TouchableOpacity style={styles.addButton} onPress={() => openForm()}>
          <Text style={[styles.addButtonText, { fontFamily: fonts.bold }]}>Add Fishing Note</Text>
        </TouchableOpacity>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(false);
            setShowDatePicker(false);
          }}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={[styles.modalTitle, { fontFamily: fonts.bold }]}>
                {editingNoteId ? 'Edit Fishing Note' : 'Add Fishing Note'}
              </Text>

              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowDatePicker(!showDatePicker)}
              >
                <Text style={[styles.dateButtonText, { fontFamily: fonts.regular }]}>
                  {date ? formatDate(date) : 'Select Date'}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <View style={styles.datePickerWrapper}>
                  <DatePicker
                    date={date || new Date()}
                    onDateChange={(newDate) => {
                      setDate(newDate);
                    }}
                    mode="date"
                    style={styles.datePicker}
                    androidVariant="nativeAndroid" 
                    textColor="#5C4033" 
                    backgroundColor="#5C4033" 
                  />
                  <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={() => setShowDatePicker(false)}
                  >
                    <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>Confirm</Text>
                  </TouchableOpacity>
                </View>
              )}

              <TextInput
                style={styles.input}
                placeholder="Gear (e.g., Spinning Rod)"
                placeholderTextColor="#6B8290"
                value={gear}
                onChangeText={setGear}
              />
              <TextInput
                style={styles.input}
                placeholder="Catch Type (e.g., Trout)"
                placeholderTextColor="#6B8290"
                value={catchType}
                onChangeText={setCatchType}
              />
              <TextInput
                style={styles.input}
                placeholder="Quantity (e.g., 3)"
                placeholderTextColor="#6B8290"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
              />
              <TextInput
                style={styles.input}
                placeholder="Location (e.g., Lake Michigan)"
                placeholderTextColor="#6B8290"
                value={location}
                onChangeText={setLocation}
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveNote}>
                  <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setModalVisible(false);
                    setShowDatePicker(false);
                  }}
                >
                  <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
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
  img: {
    height: 50,
    width: 50,
    resizeMode: 'contain',
  },
  noteCard: {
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noteContent: {
    flex: 1,
  },
  noteText: {
    fontSize: 14,
    color: '#5C4033',
    marginBottom: 5,
  },
  noteActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 5,
    marginLeft: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B8290',
    textAlign: 'center',
    marginTop: 20,
  },
  addButton: {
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
    marginVertical: 20,
    marginTop: 'auto',
    marginBottom: 80,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    textShadowColor: '#5C4033',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
  dateButton: {
    backgroundColor: '#E0F7FA',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#5AC8B0',
    marginBottom: 15,
    alignItems: 'center',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#5C4033',
  },
  datePickerWrapper: {
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#FFF3E0', 
    borderRadius: 10,
    padding: 10,
  },
  datePicker: {
    width: 300,
    marginBottom: 10,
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
  confirmButton: {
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
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default FishingNotesScreen;