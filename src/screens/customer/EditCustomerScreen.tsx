import React, { use, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Appbar, Button, FAB, TextInput } from 'react-native-paper';
import Loading from '../../components/Loading';
import { colorSystem } from '../../helpers/colorSystem';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Controller, Path, useForm } from 'react-hook-form';
import { CustomerModel } from '../../models/customerModel';
import { DataServices } from '../../services/dataServices';

const form: Path<CustomerModel>[] = ['name', 'phone'];

const EditCustomerScreen = () => {
  const navigation: any = useNavigation();
  const route: any = useRoute();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CustomerModel>({
    defaultValues: {
      name: '',
      phone: '',
    },
  });

  const [fail, setFail] = useState(false);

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
      reset({
        name: res.data.name,
        phone: res.data.phone,
      });
    }
  };

  const onSubmit = async (data: CustomerModel) => {
    console.log('data', data);
    const res = await DataServices.editCustomer(data, (route.params as any).id);
    console.log('edit', res);

    if (res !== 'fail') {
      navigation.navigate('CustomerScreen');
    } else {
      setFail(true);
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
        <Appbar.Content color="white" title={'Edit customer'} />
      </Appbar.Header>
      <View style={{ gap: 16, padding: 16 }}>
        <FlatList
          scrollEnabled={false}
          persistentScrollbar={false}
          data={form}
          contentContainerStyle={{ gap: 16 }}
          renderItem={({ item }) => (
            <View>
              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    placeholder={String(item)}
                    onBlur={onBlur}
                    onChangeText={text => onChange(text)}
                    value={
                      value === undefined || value === null
                        ? ''
                        : value.toString()
                    }
                    style={{ backgroundColor: '#f2f2f2' }}
                    mode="outlined"
                    keyboardType={item === 'phone' ? 'number-pad' : 'default'}
                  />
                )}
                name={item}
              />
              {(errors as any)[item] && <Text>This is required.</Text>}
            </View>
          )}
          keyExtractor={item => String(item)}
        />

        {fail && <Text>Somethings when wrong</Text>}

        <Button
          onPress={handleSubmit(onSubmit)}
          mode="contained"
          style={{ backgroundColor: colorSystem.primary }}
        >
          Submit
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default EditCustomerScreen;
