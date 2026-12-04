
import { useState } from 'react';

import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import MenuCard from '../components/MenuCard';

export default function MyApp() {

  const menuItems = [
    {
      id: '1',
      name: 'Burger',
      price: 120,
      details: 'Fresh chicken burger'
    },
    {
      id: '2',
      name: 'Pizza',
      price: 250,
      details: 'Cheese and chicken pizza'
    },
    {
      id: '3',
      name: 'Sandwich',
      price: 100
    },
    {
      id: '4',
      name: 'French Fries',
      price: 80,
      details: 'Crispy golden fries'
    },
    {
      id: '5',
      name: 'Cold Drink',
      price: 50
    },
  ];

  const [items, setItems] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddToOrder(item) {
    setItems(items + 1);
    setTotal(total + item.price);
  }

  function handleClear() {
    setItems(0);
    setTotal(0);
  }

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
         Cafe Amora
      </Text>

      <Text style={styles.subheading}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}

        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}

        keyExtractor={(item) => item.id}

        ListEmptyComponent={
          <Text style={styles.empty}>
            No items found
          </Text>
        }
      />

      <View style={styles.orderBox}>

        <Text style={styles.orderHeading}>
          Your Order
        </Text>

        <Text style={styles.orderText}>
          Items: {items}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>
            Clear Order
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },

  subheading: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 10,
  },

  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
  },

  orderBox: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
  },

  orderHeading: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  orderText: {
    fontSize: 17,
    marginVertical: 4,
  },

  button: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
