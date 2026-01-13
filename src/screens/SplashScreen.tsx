import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { CommonActions, NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../types/navigation'

const SplashScreen = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.dispatch(CommonActions.reset({
                index: 0,
                routes: [{ name: 'BottomTabs' }] // Navigate to BottomTabs after splash
            }))
        }, 1500)

        return () => clearTimeout(timer) // Clear the timer on unmount

    }, [navigation]) // Dependency array to ensure effect runs only once

    return (
        <View style={styles.container}>
            <Text style={styles.text}>SplashScreen</Text>
            <Text style={styles.text}>Loading...</Text>
            <Text style={styles.text}>Please wait</Text>
        </View>
    )
}

export default SplashScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0'
    },
    text: {
        fontSize: 24,
        color: '#333'
    }
})