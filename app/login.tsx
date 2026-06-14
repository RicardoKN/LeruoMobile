import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Validate email pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    console.log('Login with:', email, password);
    // Future API Gateway call:
    // axios.post('http://localhost:3000/auth/login', { email, password })
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0B0F19]">
      <StatusBar style="light" />
      <Stack.Screen options={{ headerShown: false }} />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingVertical: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Custom Header Back Button */}
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-10 h-10 bg-[#131926] border border-gray-800 rounded-full items-center justify-center mt-4 mb-8"
          >
            <Ionicons name="arrow-back" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {/* Heading */}
          <View className="mb-10">
            <Text className="text-white text-3xl font-extrabold tracking-tight">Welcome Back</Text>
            <Text className="text-gray-400 text-sm mt-2">Sign in to your Rent-A-Ride account</Text>
          </View>

          {/* Form Fields */}
          <View className="space-y-6 mb-8">
            {/* Email Field */}
            <View className="mb-4">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Email Address</Text>
              <View className="flex-row items-center bg-[#131926] border border-gray-800 focus:border-blue-500 rounded-2xl px-4 h-14">
                <Ionicons name="mail-outline" size={20} color="#9CA3AF" className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base pl-3 h-full"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="name@email.com"
                  placeholderTextColor="#4B5563"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Field */}
            <View className="mb-2">
              <View className="flex-row justify-between mb-2">
                <Text className="text-gray-300 text-sm font-semibold">Password</Text>
                <TouchableOpacity>
                  <Text className="text-blue-500 text-xs font-semibold">Forgot Password?</Text>
                </TouchableOpacity>
              </View>
              <View className="flex-row items-center bg-[#131926] border border-gray-800 focus:border-blue-500 rounded-2xl px-4 h-14">
                <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base pl-3 h-full"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#4B5563"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons 
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'} 
                    size={20} 
                    color="#9CA3AF" 
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="flex-row items-center bg-red-500/10 border border-red-500/20 p-4 rounded-xl mb-6">
              <Ionicons name="alert-circle-outline" size={20} color="#EF4444" className="mr-2" />
              <Text className="text-red-400 text-sm font-medium flex-1 pl-2">{error}</Text>
            </View>
          ) : null}

          {/* Sign In Button */}
          <TouchableOpacity 
            className="w-full bg-blue-600 py-4 rounded-2xl items-center shadow-lg active:bg-blue-700 mt-2"
            onPress={handleLogin}
          >
            <Text className="text-white font-bold text-lg">Sign In</Text>
          </TouchableOpacity>

          {/* Footer Navigation */}
          <View className="flex-row justify-center items-center mt-8">
            <Text className="text-gray-400 text-sm">Don't have an account? </Text>
            <Link href="/register" asChild>
              <TouchableOpacity>
                <Text className="text-blue-500 text-sm font-bold">Register</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
