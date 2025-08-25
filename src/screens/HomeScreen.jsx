import React, { useState, useEffect } from "react";
import {
    View, Text, FlatList,
    TouchableOpacity, StyleSheet, ActivityIndicator
} from "react-native";
import { fetchPokemons } from "../services/api";
import CardPokemon from "./CardPokemon";

export default function HomeScreen({ navigation }) {
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);
    const [isFetchingMore, setIsFetchingMore] = useState(false);

    const LIMIT = 20;

    async function loadMorePokemons() {
        if (isFetchingMore) return;
        setIsFetchingMore(true);
        const data = await fetchPokemons(LIMIT, offset);
        setPokemons((prev) => [...prev, ...data]);
        setIsFetchingMore(false);
    }

    useEffect(() => {
        async function loadData() {
            const data = await fetchPokemons(LIMIT, 0);
            setPokemons(data);
            setOffset(LIMIT);
            setLoading(false);
        }
        loadData();
    }, []);

    if (loading) {
        return <ActivityIndicator style={{ marginTop: 50 }} size="large" />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={pokemons}
                keyExtractor={(item) => item.name}
                renderItem={({ item }) => (
                    <CardPokemon
                        onPress={() => navigation.navigate('Details', { pokemonUrl: item.url })}
                        name={item.name}
                    />
                )}
                onEndReached={loadMorePokemons}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                    isFetchingMore && <ActivityIndicator style={{
                        marginVertical: 20
                    }} />
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 16,
        backgroundColor: '#0ba151ff'
    },

    item: {
        backgroundColor: '#eee',
        padding: 20,
        marginBottom: 10,
        borderRadius: 8,
    },

    text: {
        fontWeight: 'bold',
        fontSize: 16,
    }
});