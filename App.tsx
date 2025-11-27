import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/types/navigation';

import CountriesPage from './src/pages/CountriesPage';
import CountryDetail from './src/pages/CountryDetailPage';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        
        <Stack.Screen name="CountriesPage" component={CountriesPage} />
        <Stack.Screen name="CountryDetail" component={CountryDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
