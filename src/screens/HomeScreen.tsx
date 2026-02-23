import React from 'react'
import { View, Text, Button } from 'react-native'
import { useDispatch } from 'react-redux'
import { logout } from '../redux/authSlice'
import { useInternetStatus } from '../hooks/useInternetStatus'

export default function HomeScreen() {
  const dispatch = useDispatch()
  const isConnected = useInternetStatus()

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome Home </Text>
      <Text>
        Internet Status: {isConnected ? 'Online' : 'Offline'}
      </Text>

      <Button title="Logout" onPress={() => dispatch(logout())} />
    </View>
  )
}