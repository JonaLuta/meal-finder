import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerTintColor: '#E8590C',
          headerTitleStyle: { color: '#1F1F1F' },
        }}
      >
        <Stack.Screen
          name="List"
          component={ListScreen}
          options={{ title: 'Meal Finder' }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          // Title comes from the param passed by the list screen
          options={({ route }) => ({ title: route.params?.name ?? 'Recipe' })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
