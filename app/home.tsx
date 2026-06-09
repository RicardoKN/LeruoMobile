import React from 'react';
import { SafeAreaView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex bg-white h-screen">
      <ThemedView className="flex flex-col items-center justify-center p-6">
        <ThemedText className="text-3xl font-bold mb-8">Welcome to Your App</ThemedText>
        <Link href="/login" asChild>
          <TouchableOpacity className="w-full bg-blue-500 p-4 rounded mb-4">
            <ThemedText className="text-white text-center font-bold">Login</ThemedText>
          </TouchableOpacity>
        </Link>
        <Link href="/register" asChild>
          <TouchableOpacity className="w-full bg-green-500 p-4 rounded">
            <ThemedText className="text-white text-center font-bold">Register</ThemedText>
          </TouchableOpacity>
        </Link>
      </ThemedView>
    </SafeAreaView>
  );
}