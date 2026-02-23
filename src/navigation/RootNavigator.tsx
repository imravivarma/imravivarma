import { NavigationContainer } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import AuthStack from './AuthStack'
import MainDrawer from './MainDrawer'

export default function RootNavigator() {
  const isLoggedIn = useSelector(
    (state: RootState) => state.auth.isLoggedIn
  )

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainDrawer /> : <AuthStack />}
    </NavigationContainer>
  )
}