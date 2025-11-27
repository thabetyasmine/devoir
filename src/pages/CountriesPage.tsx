// src/pages/CountriesPage.tsx

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Country } from '../models/Country';
import { RootStackParamList } from '../types/navigation';

// ⚠️ Assurez-vous que ces images existent dans assets/flags
import tunisiaFlag from '../../assets/flags/tunisia_big.png';
import globeFlag from '../../assets/flags/globe.png';

// Typage de la navigation
type Nav = NativeStackNavigationProp<RootStackParamList, 'CountriesPage'>;

// Précharger les drapeaux pour éviter les require dynamiques
const flags: { [key: string]: any } = {
  tunisia: tunisiaFlag,
  globe: globeFlag,
  // ajouter d'autres drapeaux ici en minuscules
};

export default function CountriesPage() {
  const navigation = useNavigation<Nav>();
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    const load = async () => {
      const data: Country[] = require('../data/countries.json');
      setCountries(data);
    };
    load();
  }, []);

  const renderItem = ({ item }: { item: Country }) => {
    // Obtenir le drapeau correspondant
    const flagSource = item.flag ? flags[item.flag.toLowerCase()] : null;

    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => navigation.navigate('CountryDetail', { country: item })}
      >
        {flagSource && <Image source={flagSource} style={styles.flag} />}
        <Text style={styles.name}>{item.nom}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>Liste des Pays</Text>
      </View>
      <FlatList
        data={countries}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appBar: {
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#eee',
  },
  appBarTitle: { fontWeight: 'bold', fontSize: 18 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  flag: { width: 40, height: 30, marginRight: 12 },
  name: { fontSize: 16 },
});
