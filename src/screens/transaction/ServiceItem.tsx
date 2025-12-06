import { FC, useEffect, useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { Dropdown } from 'react-native-element-dropdown';
import { colorSystem } from '../../helpers/colorSystem';
import { DataModel } from '../../models/dataModel';
import { CustomerModel } from '../../models/customerModel';
import { AddTransactionSubModel } from '../../models/transactionModel';
import { Button } from 'react-native-paper';

interface Props {
  item: DataModel;
  cus: CustomerModel[];
  onServiceChange: (data: AddTransactionSubModel) => void;
}

const ServiceItem: FC<Props> = props => {
  const { item, cus, onServiceChange } = props;

  const [isShow, setIsShow] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [executor, setExecutor] = useState('');

  useEffect(() => {
    console.log(isShow);
    handleCheckboxChange(isShow);
  }, [isShow, quantity, executor]);

  const handleCheckboxChange = (isChecked: boolean) => {
    setIsShow(isChecked);
    if (isChecked) {
      onServiceChange({
        _id: item._id ? item._id.toString() : '',
        quantity: quantity,
        userId: executor,
        price: item.price,
      });
    } else {
      onServiceChange({
        _id: 'null',
        quantity: -1,
        userId: '',
        price: item.price,
      });
    }
  };

  const increaseQty = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
    }
  };

  const handleExecutorChange = (selectedItem: any) => {
    setExecutor(selectedItem._id);
  };

  return (
    <View style={{ marginVertical: 16 }}>
      <BouncyCheckbox
        size={25}
        fillColor="red"
        unFillColor="#FFFFFF"
        text={item.name}
        iconStyle={{ borderColor: 'red' }}
        innerIconStyle={{ borderWidth: 2 }}
        textStyle={{
          fontFamily: 'JosefinSans-Regular',
          textDecorationLine: 'none',
        }}
        onPress={handleCheckboxChange}
      />
      {isShow && (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Button mode="outlined" onPress={decreaseQty}>
                -
              </Button>

              <View style={{ padding: 16 }}>
                <Text style={{}}>{quantity}</Text>
              </View>

              <Button mode="outlined" onPress={increaseQty}>
                +
              </Button>
            </View>

            <Dropdown
              style={[{ flex: 1, height: 50 }]}
              data={cus}
              search
              labelField="name"
              valueField="_id"
              placeholder={'Executor'}
              searchPlaceholder="Search..."
              value={executor}
              onChange={handleExecutorChange}
            />
          </View>
          <Text style={{ paddingLeft: 35 }}>
            Price:{' '}
            <Text style={{ fontWeight: 'bold', color: colorSystem.primary }}>
              {item.price * quantity}
            </Text>
          </Text>
        </>
      )}
    </View>
  );
};

export default ServiceItem;
