import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [role, setRole] = useState<'CUSTOMER' | 'COMPANY'>('CUSTOMER');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = () => {
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    console.log('Register with:', { name, email, phoneNumber, role, password });
    // Future API Gateway call:
    // axios.post('http://localhost:3000/auth/register', { name, email, phoneNumber, role, password })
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
          showsVerticalScrollIndicator={false}
        >
          {/* Custom Header Back Button */}
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-10 h-10 bg-[#131926] border border-gray-800 rounded-full items-center justify-center mt-4 mb-6"
          >
            <Ionicons name="arrow-back" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {/* Heading */}
          <View className="mb-8">
            <Text className="text-white text-3xl font-extrabold tracking-tight">Create Account</Text>
            <Text className="text-gray-400 text-sm mt-2">Join Rent-A-Ride to start your journey</Text>
          </View>

          {/* Form Fields */}
          <View className="space-y-5 mb-8">
            {/* Full Name */}
            <View className="mb-4">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Full Name *</Text>
              <View className="flex-row items-center bg-[#131926] border border-gray-800 focus:border-blue-500 rounded-2xl px-4 h-14">
                <Ionicons name="person-outline" size={20} color="#9CA3AF" className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base pl-3 h-full"
                  value={name}
                  onChangeText={setName}
                  placeholder="John Doe"
                  placeholderTextColor="#4B5563"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Email Address */}
            <View className="mb-4">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Email Address *</Text>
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

            {/* Phone Number */}
            <View className="mb-4">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Phone Number (Optional)</Text>
              <View className="flex-row items-center bg-[#131926] border border-gray-800 focus:border-blue-500 rounded-2xl px-4 h-14">
                <Ionicons name="call-outline" size={20} color="#9CA3AF" className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base pl-3 h-full"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="+1 (555) 000-0000"
                  placeholderTextColor="#4B5563"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Role Selection Card Wrapper */}
            <View className="mb-4">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Are you Renting or Providing? *</Text>
              <View className="flex-row justify-between">
                {/* Customer Card */}
                <TouchableOpacity 
                  onPress={() => setRole('CUSTOMER')}
                  className={`flex-1 mr-2 p-4 rounded-2xl border ${
                    role === 'CUSTOMER' 
                      ? 'bg-blue-500/10 border-blue-500' 
                      : 'bg-[#131926] border-gray-800'
                  }`}
                >
                  <Ionicons 
                    name="person" 
                    size={22} 
                    color={role === 'CUSTOMER' ? '#3B82F6' : '#9CA3AF'} 
                    className="mb-2" 
                  />
                  <Text className="text-white font-bold text-sm">Rider</Text>
                  <Text className="text-gray-400 text-xs mt-1">Search & rent vehicles</Text>
                </TouchableOpacity>

                {/* Company Card */}
                <TouchableOpacity 
                  onPress={() => setRole('COMPANY')}
                  className={`flex-1 ml-2 p-4 rounded-2xl border ${
                    role === 'COMPANY' 
                      ? 'bg-blue-500/10 border-blue-500' 
                      : 'bg-[#131926] border-gray-800'
                  }`}
                >
                  <Ionicons 
                    name="briefcase" 
                    size={22} 
                    color={role === 'COMPANY' ? '#3B82F6' : '#9CA3AF'} 
                    className="mb-2" 
                  />
                  <Text className="text-white font-bold text-sm">Provider</Text>
                  <Text className="text-gray-400 text-xs mt-1">List & manage fleet</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Password */}
            <View className="mb-4">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Password *</Text>
              <View className="flex-row items-center bg-[#131926] border border-gray-800 focus:border-blue-500 rounded-2xl px-4 h-14">
                <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base pl-3 h-full"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Min. 6 characters"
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

            {/* Confirm Password */}
            <View className="mb-2">
              <Text className="text-gray-300 text-sm font-semibold mb-2">Confirm Password *</Text>
              <View className="flex-row items-center bg-[#131926] border border-gray-800 focus:border-blue-500 rounded-2xl px-4 h-14">
                <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" className="mr-3" />
                <TextInput
                  className="flex-1 text-white text-base pl-3 h-full"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Re-enter password"
                  placeholderTextColor="#4B5563"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Ionicons 
                    name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} 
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

          {/* Register Button */}
          <TouchableOpacity 
            className="w-full bg-blue-600 py-4 rounded-2xl items-center shadow-lg active:bg-blue-700 mt-2"
            onPress={handleRegister}
          >
            <Text className="text-white font-bold text-lg">Create Account</Text>
          </TouchableOpacity>

          {/* Footer Navigation */}
          <View className="flex-row justify-center items-center mt-8 mb-6">
            <Text className="text-gray-400 text-sm">Already have an account? </Text>
            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text className="text-blue-500 text-sm font-bold">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
