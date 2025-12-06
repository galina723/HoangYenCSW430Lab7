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
import { DataServices } from '../../services/dataServices';
import { TransactionModel } from '../../models/transactionModel';
import dayjs from 'dayjs';

const TransactionScreen = () => {
  const navigation: any = useNavigation();

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TransactionModel[]>([]);

  useFocusEffect(
    useCallback(() => {
      getTransaction();
    }, []),
  );

  useEffect(() => {
    getTransaction();
  }, []);

  const getTransaction = async () => {
    setLoading(true);
    const res = await DataServices.getTransaction();
    console.log('Transaction', res);
    if (res !== 'fail') {
      setData(res.data);
    }
    setLoading(false);
  };

  const renderItem = (item: TransactionModel) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('DetailTransactionScreen', { id: item._id })
        }
      >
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
              {item.id} - {dayjs(item.createdAt).format('DD/MM/YYYY HH:mm')}
            </Text>
            <FlatList
              data={item.services}
              renderItem={({ item }) => <Text>- {item.name}</Text>}
              keyExtractor={i => i._id}
            />
            <Text style={{ color: 'gray' }}>{item.customer.name}</Text>
          </View>

          <Text style={{ color: colorSystem.primary }}>{item.price} đ</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: colorSystem.primary }}>
        <Appbar.Content color="white" title={'Transaction'} />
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
          navigation.navigate('AddTransactionScreen');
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

export default TransactionScreen;
