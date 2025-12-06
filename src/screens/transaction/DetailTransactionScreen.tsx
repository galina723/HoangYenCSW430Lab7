import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { Appbar, Button, Icon, TextInput } from 'react-native-paper';
import { colorSystem } from '../../helpers/colorSystem';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Controller, Path, useForm } from 'react-hook-form';
import { DataModel } from '../../models/dataModel';
import { DataServices } from '../../services/dataServices';
import dayjs from 'dayjs';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import { TransactionModel } from '../../models/transactionModel';

const DetailTransactionScreen = () => {
  const navigation: any = useNavigation();
  const route = useRoute();

  const [data, setData] = useState<TransactionModel>();

  useEffect(() => {
    if ((route.params as any).id) {
      getService((route.params as any).id);
    }
  }, [(route.params as any).id]);

  const getService = async (id: string) => {
    const res = await DataServices.getTransactionById(id);
    console.log('transaction', res);
    if (res !== 'fail') {
      setData(res.data);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await DataServices.deleteTransaction(id);
    console.log('delete', res);
    if (res !== 'fail') {
      navigation.navigate('TransactionScreen');
    } else {
      Alert.alert('Delete fail');
    }
  };

  return (
    <View>
      <Appbar.Header style={{ backgroundColor: colorSystem.primary }}>
        <Appbar.Content color="white" title={'Transaction Detail'} />
        <Appbar.BackAction
          color="white"
          onPress={() => {
            navigation.goBack();
          }}
        />
        {data && (
          <Appbar.Action
            icon={() => (
              <Menu>
                <MenuTrigger>
                  <Icon color="white" source={'dots-vertical'} size={24} />
                </MenuTrigger>
                <MenuOptions>
                  <MenuOption onSelect={() => {}} text="See more detail" />
                  <MenuOption
                    onSelect={() => {
                      Alert.alert(
                        'Warring',
                        'Do you want to cancel this service?',
                        [
                          { text: 'Cancel' },
                          {
                            text: 'OK',
                            onPress: () => handleDelete(data?._id ?? ''),
                          },
                        ],
                      );
                    }}
                    text="Cancel"
                  />
                </MenuOptions>
              </Menu>
            )}
            color="white"
          />
        )}
      </Appbar.Header>
      <View
        style={{
          gap: 16,
          padding: 16,
          backgroundColor: '#f2f2f2',
          height: '100%',
        }}
      >
        <View
          style={{
            gap: 8,
            padding: 16,
            backgroundColor: 'white',
            borderRadius: 16,
          }}
        >
          <Text style={{ color: colorSystem.primary }}>
            General information
          </Text>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Transaction code</Text>
            <Text>{data?.id}</Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Customer</Text>
            <Text>
              {data?.customer.name} - {data?.customer.phone}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Create time</Text>
            <Text>{dayjs(data?.createdAt).format('DD/MM/YYYY HH:mm')}</Text>
          </View>
        </View>

        <View
          style={{
            gap: 8,
            padding: 16,
            backgroundColor: 'white',
            borderRadius: 16,
          }}
        >
          <Text style={{ color: colorSystem.primary }}>Service list</Text>
          <FlatList
            data={data?.services}
            renderItem={({ item }) => (
              <View
                style={{
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text>{item.name}</Text>
                <Text style={{ fontWeight: 'bold' }}>{item.price}</Text>
              </View>
            )}
            keyExtractor={i => i._id}
          />

          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Total</Text>
            <Text style={{ fontWeight: 'bold' }}>
              {data?.priceBeforePromotion}
            </Text>
          </View>
        </View>
        <View
          style={{
            gap: 8,
            padding: 16,
            backgroundColor: 'white',
            borderRadius: 16,
          }}
        >
          <Text style={{ color: colorSystem.primary }}>Cost</Text>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Amount of moneyW</Text>
            <Text style={{ fontWeight: 'bold' }}>
              {data?.priceBeforePromotion}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Discount</Text>
            <Text style={{ fontWeight: 'bold' }}>
              {data && data?.price - data?.priceBeforePromotion}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>Total payment</Text>
            <Text style={{ color: colorSystem.primary }}>{data?.price}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});

export default DetailTransactionScreen;
