import { ClerkProvider } from '@clerk/expo';
import { Slot } from 'expo-router'
import Constants from 'expo-constants'
import "../global.css";

import * as SecureStore from 'expo-secure-store'

const tokenCache = {
  async getToken(key: string) {
    return await SecureStore.getItemAsync(key)
  },
  async saveToken(key: string, value: string) {
    return await SecureStore.setItemAsync(key, value)
  },
}

const publishableKey = Constants.expoConfig?.extra?.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ?? ''

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Slot />
    </ClerkProvider>
  )
}