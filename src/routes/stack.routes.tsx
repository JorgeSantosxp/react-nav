import { createStackNavigator } from '@react-navigation/stack'

const Stack = createStackNavigator()

import HomeScreen from '../screens/HomeScreen'
import GalleryScreen from '../screens/GalleryScreen'

export function StackRoutes() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name='home'
        component={HomeScreen}
        options={{
          title: 'Main Menu',
          headerTintColor: 'blue'
        }}
      />

      <Stack.Screen
        name='gallery'
        component={GalleryScreen}
      />
    </Stack.Navigator>
  )
}