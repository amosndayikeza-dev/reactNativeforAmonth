import { useState } from "react";
import { View, Text, Pressable, FlatList, StyleSheet, } from "react-native";

const fruits = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Cherry" },
  { id: 4, name: "Mango" },
  { id: 5, name: "Watermallon" },
  { id: 6, name: "peanaple" },
];

export default function Index() {
  const [count, setCount] = useState(0);
  const [item,setItem] = useState(fruits);

  const addBanana = () => {
    setItem([...item, { id: item.length + 1, name: "Mango" }]);
  };

  return (
    <View style={styles.container} >
     <Text>Count: {count}</Text>
      <Pressable onPress={() => setCount(count + 1)} >
        <Text>Add</Text>
      </Pressable>
      <Pressable onPress={addBanana}>
        <Text>Add banana</Text>
      </Pressable>
      <FlatList
        data={item}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) =><Text> {item.name} </Text> }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container:
  {
    flex: 1,
    padding: 40,
    backgroundColor: "#f4fff4",
  },
})