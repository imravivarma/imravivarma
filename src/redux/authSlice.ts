import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

interface AuthState {
  isLoggedIn: boolean
  loading: boolean
}

const initialState: AuthState = {
  isLoggedIn: false,
  loading: false,
}

// Thunk (Fake API call)
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (data: { email: string; password: string }) => {
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 1500)
    })
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
      })
      .addCase(loginUser.fulfilled, (state) => {
        state.loading = false
        state.isLoggedIn = true
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer