import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomePage from '../pages/WelcomePage';
import CountriesPage from '../pages/CountriesPage';
import CountryDetailPage from '../pages/CountryDetailPage';



const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();


function CountriesStack() {
return (
<Stack.Navigator>
<Stack.Screen name="Countries" component={CountriesPage} options={{ title: 'Liste des Pays' }} />
<Stack.Screen name="CountryDetail" component={CountryDetailPage} options={{ title: 'Détails' }} />
</Stack.Navigator>
);
}


export default function AppNavigator() {
return (
<Drawer.Navigator
initialRouteName="Welcome"
screenOptions={{ headerShown: false }}
>
<Drawer.Screen name="Welcome" component={WelcomePage} options={{ title: 'Accueil' }} />
<Drawer.Screen name="CountriesStack" component={CountriesStack} options={{ title: 'Liste des Pays' }} />

</Drawer.Navigator>
);
}