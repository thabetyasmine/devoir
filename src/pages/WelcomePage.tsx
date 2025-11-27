import React from 'react';
import { View, Text, Image, StyleSheet, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function WelcomePage() {
const navigation = useNavigation();
return (
<View style={styles.container}>
<View style={styles.appBar}><Text style={styles.title}>Atlas Géographique</Text></View>
<Image source={require('../../assets/welcome.png')} style={styles.image} resizeMode="contain" />
<Text style={styles.welcomeText}>Découvrez les pays du monde</Text>
<Button title="Entrer" onPress={() => navigation.navigate('CountriesStack' as never)} />
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
appBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 56, justifyContent: 'center', paddingHorizontal: 16, backgroundColor: '#eee' },
title: { fontSize: 18, fontWeight: 'bold' },
image: { width: 250, height: 200, marginBottom: 16 },
welcomeText: { fontSize: 16, marginBottom: 12 }
});