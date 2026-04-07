import { useSignIn } from '@clerk/expo'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Pressable, TextInput, Text, View } from 'react-native'

export default function Page() {
  const { signIn, } = useSignIn()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    try {
      const { error } = await signIn.password({
        emailAddress,
        password,
      })

      if (error) {
        throw error
      }

      await signIn.finalize({
        navigate: () => {
          router.replace('/')
        },
      })

    } catch (err: any) {
      setError(null)

      if (err?.errors) {
        const identifierError = err.errors.find(
          (e: any) => e.code === 'form_identifier_invalid'
        )
        const passwordError = err.errors.find(
          (e: any) => e.code === 'form_password_incorrect'
        )

        if (identifierError) {
          setError('User does not exist')
        } else if (passwordError) {
          setError('Incorrect password')
        } else {
          setError('Sign in failed')
        }
      } else {
        setError('Something went wrong')
      }
    }
  }

  const handleVerify = async () => {
    try {
      await signIn.mfa.verifyEmailCode({ code })

      await signIn.finalize({
        navigate: () => {
          router.replace('/')
        },
      })

    } catch (err) {
      console.error(err)
      setError('Invalid verification code')
    }
  }
  //  VERIFY SCREEN (2FA)
  if (signIn.status === 'needs_client_trust') {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 px-6">
        <Text className="text-3xl font-bold text-teal-600 mb-6">
          Verify your account
        </Text>

        <TextInput
          className="bg-white border border-gray-300 rounded-lg w-full p-4 mb-4"
          value={code}
          placeholder="Enter verification code"
          keyboardType="numeric"
          onChangeText={setCode}
        />

        {error && (
          <Text className="text-red-500 mb-4 text-center">{error}</Text>
        )}

        <Pressable
          className="bg-teal-600 py-3 rounded-lg w-full"
          onPress={handleVerify}
        >
          <Text className="text-white text-center font-bold text-lg">
            Verify
          </Text>
        </Pressable>

        <Pressable
          className="mt-4"
          onPress={() => signIn.mfa.sendEmailCode()}
        >
          <Text className="text-teal-600 font-semibold">
            Resend Code
          </Text>
        </Pressable>
      </View>
    )
  }

  //  MAIN SIGN IN SCREEN
  return (
    <View className="flex-1 justify-center items-center bg-gray-50 px-6">
      <Text className="text-4xl font-extrabold text-teal-600 mb-6">
        Sign in
      </Text>

      {error && (
        <Text className="text-red-500 mb-4 text-center">{error}</Text>
      )}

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
        onPress={handleSubmit}
        disabled={!emailAddress || !password}
      >
        <Text className="text-white text-center text-lg font-bold">
          Sign in
        </Text>
      </Pressable>

      <View className="flex-row mt-6">
        <Text className="text-gray-700">Don`t have an account? </Text>
        <Pressable onPress={() => router.push('/sign-up')}>
          <Text className="text-teal-600 font-semibold">Sign up</Text>
        </Pressable>
      </View>

      <Pressable className="mt-4" onPress={() => router.replace('/')}>
        <Text className="text-teal-600 font-semibold">Go to Home</Text>
      </Pressable>
    </View>
  )
}