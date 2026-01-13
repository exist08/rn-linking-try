import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationProp, useNavigation, useRoute, RouteProp } from '@react-navigation/native'
import { RootStackParamList } from '../types/navigation'

const Tab = createBottomTabNavigator()

// Type for the BottomTabs route params
type BottomTabsRouteProp = RouteProp<RootStackParamList, 'BottomTabs'>;

const BottomTabs = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  const route = useRoute<BottomTabsRouteProp>()
  
  const navToEditProfile = () => {
    navigation.navigate('EditProfile')
  }

  // Handle deep link navigation within tabs
  console.log('BottomTabs received deep link to:', route?.params?.screen);
  useEffect(() => {
    if (route.params?.screen) {
      // The tab navigation will automatically handle this
    }
  }, [route.params]);

  const HomeScreen = () => (
    <View style={styles.container}>
      <Text style={styles.text}>Home Screen</Text>
      <Text style={styles.subtitle}>🏠 Welcome to the Home Tab</Text>
      <View style={styles.linkInfo}>
        <Text style={styles.linkText}>Deep link: linkapp://home</Text>
      </View>
    </View>
  );

  const ProfileScreen = () => (
    <View style={styles.container}>
      <Text style={styles.text}>Profile Screen</Text>
      <Text style={styles.subtitle}>👤 Inside Bottom Tabs</Text>
      <Pressable onPress={navToEditProfile} style={styles.button}>
        <Text style={styles.buttonText}>Go to Edit Profile</Text>
      </Pressable>
      <View style={styles.linkInfo}>
        <Text style={styles.linkText}>Deep link: linkapp://profile</Text>
      </View>
    </View>
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#fff', height: 60 },
        tabBarLabelStyle: { fontSize: 14 },
        tabBarActiveTintColor: '#667eea',
        tabBarInactiveTintColor: '#888',
      }}
      // Set initial route based on deep link params
      initialRouteName={route.params?.screen || 'Home'}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  )
}

export default BottomTabs

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        padding: 20,
    },
    text: {
        fontSize: 28,
        color: '#333',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: '#666',
        marginBottom: 30,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#667eea',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    linkInfo: {
        backgroundColor: '#e9ecef',
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#667eea',
    },
    linkText: {
        fontSize: 14,
        color: '#495057',
        fontFamily: 'monospace',
    },
})