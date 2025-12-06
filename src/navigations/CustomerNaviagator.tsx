import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CustomerScreen from '../screens/customer/CustomerScreen';
import AddCustomerScreen from '../screens/customer/AddCustomerScreen';
import CustomerDetailScreen from '../screens/customer/CustomerDetailScreen';
import EditCustomerScreen from '../screens/customer/EditCustomerScreen';
const CustomerNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'none',
        headerShown: false,
      }}
      initialRouteName="CustomerScreen"
    >
      <Stack.Screen name="CustomerScreen" component={CustomerScreen} />
      <Stack.Screen name="AddCustomerScreen" component={AddCustomerScreen} />
      <Stack.Screen
        name="CustomerDetailScreen"
        component={CustomerDetailScreen}
      />
      <Stack.Screen name="EditCustomerScreen" component={EditCustomerScreen} />
    </Stack.Navigator>
  );
};

export default CustomerNavigator;
