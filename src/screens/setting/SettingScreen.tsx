import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Button } from 'react-native-paper';
import { colorSystem } from '../../helpers/colorSystem';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions, useNavigation } from '@react-navigation/native';

const SettingScreen = () => {
  const navigation: any = useNavigation();

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    navigation.navigate('LoginScreen');
  };

  return (
    <View>
      <Appbar.Header style={{ backgroundColor: colorSystem.primary }}>
        <Appbar.Content color="white" title="Setting" />
      </Appbar.Header>
      <View
        style={{
          padding: 16,
          backgroundColor: 'white',
          height: '100%',
          width: '100%',
          gap: 16,
        }}
      >
        <Button
          onPress={handleLogout}
          mode="elevated"
          style={{ backgroundColor: colorSystem.primary }}
          labelStyle={{ color: 'white' }}
        >
          Logout
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});

export default SettingScreen;
