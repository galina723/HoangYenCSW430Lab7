import React from 'react';
import { BottomNavigation, Icon } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CommonActions } from '@react-navigation/native';
import HomeNavigator from './HomeNavigator';
import SettingScreen from '../screens/setting/SettingScreen';
import CustomerNavigator from './CustomerNaviagator';
import TransactionNavigator from './TransactionNaviagator';
import SettingNavigator from './SettingNavigator';
const Tab = createBottomTabNavigator();

const NavigationBar = () => {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        animation: 'fade',
      })}
      tabBar={({ insets, state, descriptors, navigation }) => {
        return (
          <BottomNavigation.Bar
            keyboardHidesNavigationBar
            navigationState={state}
            safeAreaInsets={insets}
            onTabPress={({ route, preventDefault }) => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (event.defaultPrevented) {
                preventDefault();
              } else {
                navigation.dispatch({
                  ...CommonActions.navigate(route.name, route.params),
                  target: state.key,
                });
              }
            }}
            renderIcon={({ route, focused, color }) => {
              const { options } = descriptors[route.key];
              if (options.tabBarIcon) {
                return options.tabBarIcon({ focused, color, size: 24 });
              }

              return null;
            }}
            getLabelText={({ route }) => {
              const { options } = descriptors[route.key];
              const label =
                options.tabBarLabel !== undefined
                  ? options.tabBarLabel
                  : options.title !== undefined
                  ? options.title
                  : ('' as any);

              return label;
            }}
          />
        );
      }}
    >
      <Tab.Screen
        name="HomeScreen"
        component={HomeNavigator}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: () => {
            return <Icon size={24} source="home" />;
          },
        }}
      />
      <Tab.Screen
        name="TransactionScreen"
        component={TransactionNavigator}
        options={{
          tabBarLabel: 'Transaction',
          tabBarIcon: () => {
            return <Icon size={24} source="bank" />;
          },
        }}
      />
      <Tab.Screen
        name="CustomerScreen"
        component={CustomerNavigator}
        options={{
          tabBarLabel: 'Customer',
          tabBarIcon: () => {
            return <Icon size={24} source="account" />;
          },
        }}
      />
      <Tab.Screen
        name="SettingScreen"
        component={SettingNavigator}
        options={{
          tabBarLabel: 'Setting',
          tabBarIcon: () => {
            return <Icon size={24} source="settings-helper" />;
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default NavigationBar;
