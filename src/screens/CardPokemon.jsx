import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function CardPokemon({ name, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Text style={styles.text} >{name}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 20,
        backgroundColor: '#eee',
        marginBottom: 10,
        borderRadius: 8,
    },

    text: {
        fontSize: 18,
        fontWeight: 'bold',
    }
});