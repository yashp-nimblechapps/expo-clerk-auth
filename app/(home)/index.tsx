import { Show, useUser, useClerk} from '@clerk/expo'
import { useRouter } from 'expo-router'
import { Text, View, Pressable } from 'react-native'

export default function Page() {
  const { user } = useUser()
  const { signOut } = useClerk()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await signOut()
      router.replace('/sign-in')
    } catch (error) {
      console.log('Error logging out: ', error)
    }
  }

  return (
    <View className='flex-1 justify-center items-center bg-gray-50 px-4'>

      {/* SIGNED OUT */}
      <Show when="signed-out">
        <View className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
          <Text className="text-teal-600 text-3xl font-bold mb-4 text-center"> Welcome!</Text>
          <Text className="text-gray-700 text-lg mb-6 text-center">
            Please sign in or sign up to continue
          </Text>

          <View className="flex-row justify-between">
            <Pressable
              className="bg-teal-600 py-2 px-4 rounded-lg flex-1 mr-2"
              onPress={() => router.push('/sign-in')}
            >
              <Text className="text-white text-center text-lg font-bold">Sign in</Text>
            </Pressable>

            <Pressable
              className="bg-teal-600 py-2 px-4 rounded-lg flex-1 ml-2"
              onPress={() => router.push('/sign-up')}
            >
              <Text className="text-white text-center text-lg font-bold">Sign up</Text>
            </Pressable>
          </View>
        </View>
      </Show>

      {/* SIGNED IN */}
      <Show when="signed-in">
        <View className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
          <Text className="text-teal-600 text-3xl font-bold mb-4 text-center">
            Welcome Back!
          </Text>

          <Text className="text-gray-700 text-lg mb-6 text-center">
            Hello {user?.emailAddresses[0]?.emailAddress}
          </Text>

          <Pressable
            className="bg-teal-600 py-2 rounded-lg mt-4"
            onPress={handleLogout}
          >
            <Text className="text-white text-center text-lg font-bold">Logout</Text>
          </Pressable>
        </View>
      </Show>
    </View>
  )
}
