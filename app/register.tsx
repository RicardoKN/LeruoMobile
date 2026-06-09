import React, { useState } from 'react';
import { SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import { Link, Stack } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    // Implement register logic here
    console.log('Register with:', email, password, confirmPassword);
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900">
      <Stack.Screen options={{ title: 'Register' }} />
      <ThemedView className="flex-1 items-center justify-center p-6">
        <ThemedText className="text-3xl font-bold mb-8">Register</ThemedText>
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
        <ThemedView className="w-full mb-4">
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
        <ThemedView className="w-full mb-6">
          <ThemedText className="mb-2">Confirm Password:</ThemedText>
          <TextInput
            className="w-full h-12 px-4 border border-gray-300 dark:border-gray-700 rounded"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm your password"
            placeholderTextColor="#9CA3AF"
          />
        </ThemedView>
        <TouchableOpacity
          className="w-full bg-blue-500 p-4 rounded"
          onPress={handleRegister}
        >
          <ThemedText className="text-white text-center font-bold">Register</ThemedText>
        </TouchableOpacity>
        <Link href="/login" className="mt-4">
          <ThemedText className="text-blue-500">Already have an account? Login</ThemedText>
        </Link>
      </ThemedView>
    </SafeAreaView>
  );
}
