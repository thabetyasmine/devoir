import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Country } from '../models/Country';

// Mapping statique des drapeaux
const flags: { [key: string]: any } = {
  tunisia: require('../../assets/flags/tunisia_big.png'),
  globe: require('../../assets/flags/globe.png'),

};

export default function CountryDetailPage() {
  const route = useRoute<RouteProp<Record<string, { country: Country }>, string>>();
  const country = route.params?.country;

  if (!country) return <View><Text>Aucune donnée</Text></View>;

  const flagSource = country.flag ? flags[country.flag.toLowerCase()] : null;

  const populationMillions = (Number(country.population) / 1_000_000).toFixed(1);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>{country.nom}</Text>
      </View>

      {flagSource && <Image source={flagSource} style={styles.flagLarge} />}
      
      <Text style={styles.label}>
        Capitale: <Text style={styles.value}>{country.capitale}</Text>
      </Text>
      <Text style={styles.label}>
        Population: <Text style={styles.value}>{populationMillions} millions d'habitants</Text>
      </Text>
      <Text style={styles.label}>
        Superficie: <Text style={styles.value}>{country.superficie} km2</Text>
      </Text>
      <Text style={styles.label}>
        Langue(s): <Text style={styles.value}>{country.langues}</Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  appBar: {
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 8,
    backgroundColor: '#eee',
    marginBottom: 12,
  },
  appBarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  flagLarge: {
    width: '100%',
    height: 200,
    marginBottom: 12,
    resizeMode: 'contain',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  value: {
    fontWeight: '600',
  },
});
