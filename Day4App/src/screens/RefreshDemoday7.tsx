import { useCallback,useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Item = { id: string; title: string };

export default function RefreshDemo() {
    const insets = useSafeAreaInsets();
    const [refreshing, setRefreshing] = useState(false);
    const [items, setItems] = useState<Item[]>([
        { id: "1", title: "First Item" },
        { id: "2", title: "Second item" },
    ]);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setItems((prev) => [{ id: String(Date.now()), title: `New item at ${new Date().toLocaleTimeString}` }, ...prev]);
        setRefreshing(false);
    }, []);

    return(
        <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <View
                    style={{padding:20,backgroundColor:"white",borderBottomWidth:1,borderColor:"#e2e8f0"}}
                >
                    <Text style={{fontSize:18}} > {item.title} </Text>
                </View>
            )}

            refreshing={refreshing}
            onRefresh={onRefresh}
            progressViewOffset={insets.top}
            contentContainerStyle={{ paddingTop: insets.top}}
        />
    )

}