import { createDrawerNavigator } from '@react-navigation/drawer'
import HomeScreen from '../screens/HomeScreen'
import OrdersScreen from '../screens/OrdersScreen'

const Drawer = createDrawerNavigator()

export default function MainDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Orders" component={OrdersScreen} />
    </Drawer.Navigator>
  )
}