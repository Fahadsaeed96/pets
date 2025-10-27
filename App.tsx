import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Image, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import pets from './pets';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pettedPets, setPettedPets] = useState<Set<number>>(new Set());
  const [adoptedPets, setAdoptedPets] = useState<Set<number>>(new Set());

  const categories = ['All', 'Cat', 'Dog', 'Rabbit'];

  const filteredPets = pets.filter(pet => {
    const matchesSearch = 
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || pet.type === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handlePet = (pet: typeof pets[0]) => {
    const newPettedPets = new Set(pettedPets);
    if (newPettedPets.has(pet.id)) {
      newPettedPets.delete(pet.id);
    } else {
      newPettedPets.add(pet.id);
    }
    setPettedPets(newPettedPets);
  };

  const handleAdopt = (pet: typeof pets[0]) => {
    const newAdoptedPets = new Set(adoptedPets);
    if (newAdoptedPets.has(pet.id)) {
      newAdoptedPets.delete(pet.id);
    } else {
      newAdoptedPets.add(pet.id);
    }
    setAdoptedPets(newAdoptedPets);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search for a pet..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={styles.categoryContent}
        bounces={false}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive
            ]}
            onPress={() => setSelectedCategory(category)}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.categoryButtonText,
              selectedCategory === category && styles.categoryButtonTextActive
            ]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredPets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isPetted = pettedPets.has(item.id);
          const isAdopted = adoptedPets.has(item.id);
          const imageUri = isPetted ? item.image2 : item.image;
          
          return (
            <View style={styles.petCard}>
              <Image 
                source={{ uri: imageUri }} 
                style={styles.petImage}
                resizeMode="cover"
              />
              <Text style={styles.petName}>{item.name}</Text>
              <Text style={styles.petType}>{item.type.toUpperCase()}</Text>
              <Text style={styles.petDescription}>{item.description}</Text>
              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.petButton}
                  onPress={() => handlePet(item)}
                >
                  <Text style={styles.petButtonText}>Pet</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.adoptButton}
                  onPress={() => handleAdopt(item)}
                >
                  <Text style={[
                    styles.adoptButtonText,
                    isAdopted && styles.adoptButtonTextAdopted
                  ]}>Adopt</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No pets found matching your search</Text>
        }
        contentContainerStyle={styles.listContent}
      />
      
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  categoryContainer: {
    marginBottom: 20,
    height: 50,
  },
  categoryContent: {
    alignItems: 'center',
    paddingRight: 20,
  },
  categoryButton: {
    backgroundColor: '#E8E8F8',
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 10,
    marginRight: 12,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  categoryButtonActive: {
    backgroundColor: '#8B5CF6',
  },
  categoryButtonText: {
    color: '#8B5CF6',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingBottom: 20,
  },
  petCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  petImage: {
    width: '100%',
    height: 250,
    backgroundColor: '#f0f0f0',
  },
  petName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 15,
    marginHorizontal: 20,
    marginBottom: 5,
  },
  petType: {
    fontSize: 14,
    color: '#888',
    marginHorizontal: 20,
    marginBottom: 10,
    fontWeight: '500',
  },
  petDescription: {
    fontSize: 16,
    color: '#000',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  petButton: {
    flex: 1,
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  petButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  adoptButton: {
    flex: 1,
    backgroundColor: '#22C55E',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  adoptButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  adoptButtonTextAdopted: {
    color: '#DC2626',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 50,
  },
});
