import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { colorSystem } from '../../helpers/colorSystem';
import dayjs from 'dayjs';
import { Appbar, Icon } from 'react-native-paper';
import {
  MenuTrigger,
  Menu,
  MenuOption,
  MenuOptions,
} from 'react-native-popup-menu';
import { useNavigation, useRoute } from '@react-navigation/native';
import { DataServices } from '../../services/dataServices';
import { CustomerDetailModel } from '../../models/customerModel';

const CustomerDetailScreen = () => {
  const navigation: any = useNavigation();
  const route = useRoute();

  const [data, setData] = useState<CustomerDetailModel>();

  useEffect(() => {
    console.log((route.params as any).id);
    if ((route.params as any).id) {
      getService((route.params as any).id);
    }
  }, [(route.params as any).id]);

  const getService = async (id: string) => {
    const res = await DataServices.getCustomerById(id);
    console.log('Customers', res);
    if (res !== 'fail') {
      setData(res.data);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await DataServices.deleteCustomerService(id);
    console.log('delete', res);
    if (res !== 'fail') {
      navigation.navigate('CustomerScreen');
    } else {
      Alert.alert('Delete fail');
    }
  };

  return (
    <View>
      <Appbar.Header style={{ backgroundColor: colorSystem.primary }}>
        <Appbar.Content color="white" title={'Customer Detail'} />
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
                  <MenuOption
                    onSelect={() => {
                      navigation.navigate('EditCustomerScreen', {
                        id: data?._id,
                      });
                    }}
                    text="Edit"
                  />
                  <MenuOption
                    onSelect={() => {
                      Alert.alert(
                        'Warring',
                        'Do you want to delete this service?',
                        [
                          { text: 'Cancel' },
                          {
                            text: 'OK',
                            onPress: () => handleDelete(data?._id ?? ''),
                          },
                        ],
                      );
                    }}
                    text="Delete"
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
            <Text style={{ color: 'gray' }}>Name</Text>
            <Text>{data?.name}</Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Phone</Text>
            <Text>{data?.phone}</Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Total spent</Text>
            <Text style={{ color: colorSystem.primary }}>
              {data?.totalSpent}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Time</Text>
            <Text>{dayjs(data?.createdAt).format('DD/MM/YYYY HH:mm')}</Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: 'gray' }}>Last update</Text>
            <Text>{dayjs(data?.updatedAt).format('DD/MM/YYYY HH:mm')}</Text>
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
          <Text style={{ color: colorSystem.primary }}>
            Transaction history
          </Text>
          <FlatList
            data={data?.transactions}
            contentContainerStyle={{ gap: 8 }}
            renderItem={({ item }) => (
              <View
                style={{
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: '#e2e2e2',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexDirection: 'row',
                  padding: 16,
                }}
              >
                <View style={{ gap: 8, flexDirection: 'column' }}>
                  <Text style={{ fontWeight: 'bold' }}>
                    {item.id} -{' '}
                    {dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')}
                  </Text>
                  <FlatList
                    data={item.services}
                    renderItem={({ item }) => <Text>- {item.name}</Text>}
                    keyExtractor={i => i._id}
                  />
                  <Text style={{ color: 'gray' }}>{item.customer.name}</Text>
                </View>

                <Text style={{ color: colorSystem.primary }}>
                  {item.price} đ
                </Text>
              </View>
            )}
            keyExtractor={i => i._id}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});

export default CustomerDetailScreen;
