import React, { useEffect, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CustomerModel } from '../../models/customerModel';
import { DataModel } from '../../models/dataModel';
import { DataServices } from '../../services/dataServices';
import { Appbar, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { colorSystem } from '../../helpers/colorSystem';
import ServiceItem from './ServiceItem';
import {
  AddTransactionModel,
  AddTransactionSubModel,
} from '../../models/transactionModel';
import { Dropdown } from 'react-native-element-dropdown';

const AddTransactionScreen = () => {
  const navigation: any = useNavigation();

  const [customer, setCustomer] = useState<CustomerModel[]>([]);
  const [data, setData] = useState<DataModel[]>([]);
  const [customerSelect, setCustomerSelect] = useState('');
  const [selectData, setSelectData] = useState<AddTransactionSubModel[]>([]);

  useEffect(() => {
    getCustomer();
    getAllServices();
  }, []);

  const getCustomer = async () => {
    const res = await DataServices.getCustomer();
    console.log('customer', res);
    if (res !== 'fail') {
      setCustomer(res.data);
    }
  };

  const getAllServices = async () => {
    const res = await DataServices.getAllService();
    console.log('all', res);
    if (res !== 'fail') {
      setData(res.data);
    }
  };

  const calcMoney = () => {
    let totalT = 0;
    console.log(selectData);
    selectData.forEach((total, item) => {
      if (total._id !== 'null' && total.price !== -1) {
        const price = total.price ?? 0;
        totalT += price;
      }
    }, 0);

    return totalT;
  };

  const handleSubmit = async () => {
    try {
      const dataT: AddTransactionModel = {
        customerId: customerSelect,
        servicesL: selectData,
      };

      await DataServices.addTransaction(dataT);

      navigation.navigate('TransactionScreen');
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={{ backgroundColor: colorSystem.primary }}>
        <Appbar.BackAction
          color="white"
          onPress={() => {
            navigation.goBack();
          }}
        />
        <Appbar.Content color="white" title={'Add customer'} />
      </Appbar.Header>
      <View style={{ gap: 16, padding: 16, backgroundColor: 'white' }}>
        <ScrollView>
          <Text>Customer *</Text>
          <Dropdown
            style={{ padding: 16, borderWidth: 1, borderColor: 'gray' }}
            data={customer}
            search
            maxHeight={300}
            labelField="name"
            valueField="_id"
            placeholder={'Select customer'}
            searchPlaceholder="Search..."
            value={customerSelect}
            onChange={item => {
              setCustomerSelect(item._id);
            }}
          />
          <FlatList
            scrollEnabled={false}
            persistentScrollbar={false}
            data={data}
            contentContainerStyle={{ gap: 16 }}
            renderItem={({ item }) => (
              <ServiceItem
                item={item}
                cus={customer}
                onServiceChange={data => setSelectData([...selectData, data])}
              />
            )}
            keyExtractor={item => String(item)}
          />
        </ScrollView>
        <Button
          onPress={handleSubmit}
          mode="contained"
          style={{ backgroundColor: colorSystem.primary }}
        >
          See summary: ({calcMoney()}
          đ)
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 120,
  },
});

export default AddTransactionScreen;
