import React, { useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

const counter = () => {
    return (<View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.h1}>New Counter Page!</Text>
            <Text style={styles.subhead}>Redesign this, hehe?</Text>
        </View>
        <View style={styles.main}>
            <Text style={styles.h1}>Home moved to Home</Text>

        </View>
    </View>)
}

export default counter

const styles = StyleSheet.create({
    container: {
        flex:1,
        alignItems: 'center',
        backgroundColor: 'black'
    },
    header: {
        borderWidth: 1,
        width:'100%',
        height: 'auto',
        backgroundColor: '#0F0F0F',
        borderBottomColor: 'grey',
        paddingStart: 15,
        paddingTop:20,
        paddingBottom:20,
        paddingEnd:15,
    },
    h1: {
        color: '#ffffff',
        fontSize:20,
        fontWeight: 'bold'
    },
    subhead:{
        color: '#f5f5f5',
        fontWeight: 'condensedBold'

    },
    main: {
        borderWidth: 1,
        width:'100%',
        height: 'auto',
        paddingStart: 15,
        paddingTop:20,
        paddingBottom:20,
        paddingEnd:15,
    },

    // footer: {
    //     borderWidth: 1,
    //     width:'100%',
    //     height: 80,
    //     backgroundColor: '#0F0F0F',
    // },

})