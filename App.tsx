import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import SplashScreen from './src/screens/SplashScreen'
import BottomTabs from './src/screens/BottomTabs'
import EditProfile from './src/screens/EditProfile'
import 'react-native-gesture-handler'
import 'react-native-reanimated'
import PostDetail from './src/screens/PostDetail'

const linking = {
  prefixes: ['linkapp://'],
  config: {
    screens: {
      Splash: 'splash',
      EditProfile: 'editprofile',
      BottomTabs: {
        path: '',
        screens: {
          Home: 'home',
          Profile: 'profile',
        },
      },
      PostDetail: 'post/:id',
    },
  },
}


const Stack = createNativeStackNavigator()

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer linking={linking}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="BottomTabs" component={BottomTabs} />
          <Stack.Screen name="EditProfile" component={EditProfile} />
          <Stack.Screen name="PostDetail" component={PostDetail} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  )
}

export default App
