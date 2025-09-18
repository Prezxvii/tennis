import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, View, TextInput, KeyboardAvoidingView, Platform, SafeAreaView, Image } from 'react-native';
import { courts } from '../data/courts';
import CourtItem from '../components/CourtItem';
import searchIcon from '../components/search-icon.png'; // <-- New import for the local image

const CourtListScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [filteredCourts, setFilteredCourts] = useState(courts);

  useEffect(() => {
    if (searchText === '') {
      setFilteredCourts(courts);
    } else {
      const filtered = courts.filter(court =>
        court.name.toLowerCase().includes(searchText.toLowerCase()) ||
        court.location.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredCourts(filtered);
    }
  }, [searchText]);

  const renderItem = ({ item }) => (
    <CourtItem 
      court={item} 
      onPress={() => navigation.navigate('CourtDetail', { courtId: item.id })}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          <View style={styles.searchBarContainer}>
            <Image source={searchIcon} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for a court..."
              placeholderTextColor="#999"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <FlatList
            data={filteredCourts}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  searchIcon: {
    marginRight: 10,
    width: 24,
    height: 24,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
});

export default CourtListScreen;