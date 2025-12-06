import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/home/HomeScreen';
import AddScreen from '../screens/home/AddScreen';
import DetailScreen from '../screens/home/DetailScreen';
import EditScreen from '../screens/home/EditScreen';
import HomeNavigator from './HomeNavigator';
import NavigationBar from './NavigationBar';

const AuthNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'none',
        headerShown: false,
      }}
      initialRouteName="LoginScreen"
    >
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        initialParams={{ refetch: false }}
      />
      <Stack.Screen name="HomeScreen" component={NavigationBar} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
