import React, { useState } from 'react';
import { SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import { Link, Stack } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Implement login logic here
    console.log('Login with:', email, password);
  };

  return (
    <SafeAreaView className="flex bg-white h-screen">
      <Stack.Screen options={{ title: 'Login' }} />
      <ThemedView className="flex flex-col items-center justify-center p-6">
        <ThemedText className="text-3xl font-bold mb-8">Login</ThemedText>
        <ThemedView className="w-full mb-4">
          <ThemedText className="mb-2">Email:</ThemedText>
          <TextInput
            className="w-full h-12 px-4 border border-gray-300 dark:border-gray-700 rounded"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#9CA3AF"
          />
        </ThemedView>
        <ThemedView className="w-full mb-6">
          <ThemedText className="mb-2">Password:</ThemedText>
          <TextInput
            className="w-full h-12 px-4 border border-gray-300 dark:border-gray-700 rounded"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#9CA3AF"
          />
        </ThemedView>
        <TouchableOpacity
          className="w-full bg-blue-500 p-4 rounded"
          onPress={handleLogin}
        >
          <ThemedText className="text-white text-center font-bold">Login</ThemedText>
        </TouchableOpacity>
        <Link href="/register" className="mt-4">
          <ThemedText className="text-blue-500">Don't have an account? Register</ThemedText>
        </Link>
      </ThemedView>
    </SafeAreaView>
  );
}
