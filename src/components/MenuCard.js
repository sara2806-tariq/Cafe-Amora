
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>Rs. {price}</Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 15,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  price: {
    fontSize: 17,
    color: 'green',
    marginTop: 5,
  },

  details: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
});
