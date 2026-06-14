import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#0B0F19]">
      <StatusBar style="light" />
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand / Logo Header */}
        <View className="items-center mt-10">
          <View className="w-24 h-24 bg-blue-500/10 rounded-full items-center justify-center mb-6 border border-blue-500/20">
            <View className="w-16 h-16 bg-blue-500/20 rounded-full items-center justify-center">
              <Ionicons name="car-sport" size={32} color="#3B82F6" />
            </View>
          </View>
          <Text className="text-white text-4xl font-extrabold tracking-tight">
            Rent<Text className="text-blue-500">A</Text>Ride
          </Text>
          <Text className="text-gray-400 text-center text-sm mt-3 px-6 leading-relaxed">
            The premium B2C car rental platform powered by mutual, bidirectional trust ratings.
          </Text>
        </View>

        {/* Feature Highlights */}
        <View className="my-10">
          {/* Feature 1: Trust Score */}
          <View className="flex-row items-center bg-[#131926] p-4 rounded-2xl mb-4 border border-blue-500/10">
            <View className="w-12 h-12 bg-yellow-500/10 rounded-xl items-center justify-center mr-4">
              <Ionicons name="star" size={22} color="#EAB308" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">Bidirectional Trust Scores</Text>
              <Text className="text-gray-400 text-xs mt-1">
                Owners rate customers post-rental. Build your score to unlock premium fleet options.
              </Text>
            </View>
          </View>

          {/* Feature 2: Verified Fleet */}
          <View className="flex-row items-center bg-[#131926] p-4 rounded-2xl mb-4 border border-blue-500/10">
            <View className="w-12 h-12 bg-blue-500/10 rounded-xl items-center justify-center mr-4">
              <Ionicons name="checkmark-circle" size={22} color="#3B82F6" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">Verified Fleet Inventory</Text>
              <Text className="text-gray-400 text-xs mt-1">
                Browse and book verified rides directly from verified local car providers.
              </Text>
            </View>
          </View>

          {/* Feature 3: Smart Bookings */}
          <View className="flex-row items-center bg-[#131926] p-4 rounded-2xl border border-blue-500/10">
            <View className="w-12 h-12 bg-green-500/10 rounded-xl items-center justify-center mr-4">
              <Ionicons name="flash" size={22} color="#22C55E" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-bold text-base">Instant Confirmations</Text>
              <Text className="text-gray-400 text-xs mt-1">
                Fast booking request processing with transparent pricing and no hidden fees.
              </Text>
            </View>
          </View>
        </View>

        {/* Buttons / Actions */}
        <View className="w-full mt-auto">
          <Link href="/register" asChild>
            <TouchableOpacity className="w-full bg-blue-600 py-4 rounded-2xl items-center mb-4 shadow-lg active:bg-blue-700">
              <Text className="text-white font-bold text-lg">Create Account</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/login" asChild>
            <TouchableOpacity className="w-full bg-[#131926] border border-gray-800 py-4 rounded-2xl items-center active:bg-gray-900">
              <Text className="text-gray-300 font-bold text-lg">Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}