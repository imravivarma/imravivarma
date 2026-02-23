import React, { useState } from 'react'
import { View, Text, TextInput, Button, ActivityIndicator } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../redux/authSlice'
import { AppDispatch, RootState } from '../redux/store'

export default function LoginScreen() {
  const dispatch = useDispatch<AppDispatch>()
  const { loading } = useSelector((state: RootState) => state.auth)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <View style={{ flex:1, padding: 20,justifyContent:'center',backgroundColor:'#efebeb' }}>
      <Text>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 10,borderRadius:20  }}
      />

      <Text>Password</Text>
      <TextInput
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 20,borderRadius:20 }}
      />

      {loading ? (
        <ActivityIndicator />
      ) : (
        <Button
          title="Login"
          onPress={() => dispatch(loginUser({ email, password }))}
        />
      )}
    </View>
  )
}