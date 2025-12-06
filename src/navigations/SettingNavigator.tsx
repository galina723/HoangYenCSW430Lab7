import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SettingScreen from '../screens/setting/SettingScreen';
import AuthNavigator from './AuthNavigator';

const SettingNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'none',
        headerShown: false,
      }}
      initialRouteName="SettingScreen"
    >
      <Stack.Screen
        name="SettingScreen"
        component={SettingScreen}
        initialParams={{ refetch: false }}
      />
      <Stack.Screen name="AuthScreen" component={AuthNavigator} />
    </Stack.Navigator>
  );
};

export default SettingNavigator;
