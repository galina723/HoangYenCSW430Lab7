import React, { use, useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Appbar, FAB, Icon } from 'react-native-paper';
import Loading from '../../components/Loading';
import { colorSystem } from '../../helpers/colorSystem';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { CustomerModel } from '../../models/customerModel';
import { DataServices } from '../../services/dataServices';

const CustomerScreen = () => {
  const navigation: any = useNavigation();

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<CustomerModel[]>([]);

  useFocusEffect(
    useCallback(() => {
      getCustomer();
    }, []),
  );

  useEffect(() => {
    getCustomer();
  }, []);

  const getCustomer = async () => {
    setLoading(true);
    const res = await DataServices.getCustomer();
    console.log('customer', res);
    if (res !== 'fail') {
      setData(res.data);
    }
    setLoading(false);
  };

  const renderItem = (item: CustomerModel) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('CustomerDetailScreen', { id: item._id })
        }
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
          <View style={{ gap: 8, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: 'gray' }}>Customer</Text>
            <Text>{item.name}</Text>
          </View>
          <View style={{ gap: 8, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: 'gray' }}>Phone</Text>
            <Text>{item.phone}</Text>
          </View>
          <View style={{ gap: 8, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: 'gray' }}>Total money</Text>
            <Text style={{ color: colorSystem.primary }}>
              {item.totalSpent} đ
            </Text>
          </View>
        </View>
        <View style={{ gap: 8, flexDirection: 'column', alignItems: 'center' }}>
          <Icon source={'star'} color={colorSystem.primary} size={24} />\
          <Text style={{ color: colorSystem.primary }}>{item.loyalty}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: colorSystem.primary }}>
        <Appbar.Content color="white" title={'Customer'} />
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
        {loading ? (
          <Loading />
        ) : (
          <FlatList
            data={data}
            renderItem={({ item }) => renderItem(item)}
            keyExtractor={(item, index) => item._id ?? index.toString()}
            contentContainerStyle={{ gap: 16 }}
          />
        )}
      </View>
      <FAB
        icon="plus"
        color={'white'}
        style={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          backgroundColor: colorSystem.primary,
        }}
        onPress={() => {
          navigation.navigate('AddCustomerScreen');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default CustomerScreen;
