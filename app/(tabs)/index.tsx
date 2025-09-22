import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

const items = [
  { id: 1, name: "Cupboard", price: "$10.00" },
  { id: 2, name: "Wooden Bed", price: "$15.00" },
  { id: 3, name: "Wooden Chair", price: "$20.00" },
  { id: 4, name: "Wooden Table", price: "$25.00" },
  { id: 5, name: "Tiles", price: "$30.00" },
  { id: 5, name: "Red Paint", price: "$30.00" },
  { id: 5, name: "Electric Lamp", price: "$30.00" },
];

export default function TabOneScreen() {
  const handleAddToCart = (item: any) => {
    // Add your logic to handle adding the item to the cart
    console.log(`${item.name} added to cart!`);
  };

 return (
   <View style={styles.container}>
     <Text style={styles.title}>Shopping Cart</Text>
     <ScrollView style={styles.scrollView}>
       {items.map((item) => (
         <View key={item.id} style={styles.itemContainer}>
           <Text style={styles.itemName}>{item.name}</Text>
           <Text style={styles.itemPrice}>{item.price}</Text>
           <TouchableOpacity
             style={styles.button}
             onPress={() => handleAddToCart(item)}
           >
             <Text style={styles.buttonText}>Add to Cart</Text>
           </TouchableOpacity>
         </View>
       ))}
     </ScrollView>
     <View
       style={styles.separator}
       lightColor="#eee"
       darkColor="rgba(255,255,255,0.1)"
     />
     {/* <EditScreenInfo path="app/(tabs)/index.tsx" /> */}
   </View>
 );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
  },
  scrollView: {
    width: "100%",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  itemContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    width: "100%",
  },
  itemName: {
    fontSize: 18,
  },
  itemPrice: {
    fontSize: 16,
    color: "gray",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
