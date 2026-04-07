import React, { useState } from 'react'
import { TextInput, View, Pressable, Text } from 'react-native'
import { useSignUp } from '@clerk/expo'
import { useRouter } from 'expo-router'

export default function Page() {
  const { signUp } = useSignUp()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = useState('')
  const [password, setPassword] = useState('')
  const [pendingVerification, setPendingVerification] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSignUp = async () => {
    try {
      const { error } = await signUp.password({
        emailAddress,
        password,
      })

      if (error) {
        throw error
      }

      await signUp.verifications.sendEmailCode()

      setPendingVerification(true)
      setError(null)
    } catch (err: any) {
      setError(null)

      if (err?.errors) {
        const passwordError = err.errors.find(
          (e: any) => e.code === 'form_password_pwned'
        )
        const lengthError = err.errors.find(
          (e: any) => e.code === 'form_password_length_too_short'
        )

        if (passwordError) {
          setError(
            'Your password was found in a data breach. Use a different password'
          )
        } else if (lengthError) {
          setError('Password must be at least 8 characters long')
        } else {
          setError('Sign up failed')
        }
      } else {
        setError('Something went wrong')
      }
    }
  }

  const handleVerify = async () => {
    try {
      await signUp.verifications.verifyEmailCode({
        code,
      })
      
      await signUp.finalize({
        navigate: () => {
          router.replace('/')
        },
      })

    } catch (err) {
      console.error(err)
      setError('Invalid verification code')
    }
  }
  
  return (
    <View className="flex-1 justify-center items-center bg-gray-50 px-6">
      
      <Text className="text-4xl font-extrabold text-teal-600 mb-6">
        Sign up
      </Text>

      {error && (
        <Text className="text-red-500 mb-4 text-center">{error}</Text>
      )}

      {!pendingVerification && (
        <>
          <TextInput
            className="bg-white border border-gray-300 rounded-lg w-full p-4 mb-4"
            autoCapitalize="none"
            value={emailAddress}
            placeholder="Email..."
            keyboardType="email-address"
            onChangeText={setEmailAddress}
          />

          <TextInput
            className="bg-white border border-gray-300 rounded-lg w-full p-4 mb-4"
            value={password}
            placeholder="Password..."
            secureTextEntry
            onChangeText={setPassword}
          />

          <Pressable
            className={`bg-teal-600 py-4 rounded-full w-full ${
              !emailAddress || !password ? 'opacity-50' : ''
            }`}
            onPress={handleSignUp}
            disabled={!emailAddress || !password}
          >
            <Text className="text-white text-center text-lg font-bold">
              Sign up
            </Text>
          </Pressable>

          <View className="flex-row justify-center mt-6">
            <Text className="text-gray-700">
              Already have an account?
            </Text>
            <Pressable onPress={() => router.push('/sign-in')}>
              <Text className="text-teal-600 font-semibold ml-1">
                Sign in
              </Text>
            </Pressable>
          </View>
        </>
      )}

      {pendingVerification && (
        <>
          <TextInput
            className="bg-white border border-gray-300 rounded-lg w-full p-4 mb-4"
            value={code}
            placeholder="Enter verification code"
            keyboardType="numeric"
            onChangeText={setCode}
          />

          <Pressable
            className="bg-teal-600 py-4 rounded-full w-full"
            onPress={handleVerify}
          >
            <Text className="text-white text-center text-lg font-bold">
              Verify Email
            </Text>
          </Pressable>

          <Pressable
            className="mt-6"
            onPress={() => router.push('/')}
          >
            <Text className="text-teal-600 font-semibold">
              Go to Home
            </Text>
          </Pressable>
        </>
      )}
    </View>
  )
}