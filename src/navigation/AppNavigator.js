// src/navigation/AppNavigator.js

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CourtListScreen from '../screens/CourtListScreen'; // Correct import
import CourtDetailScreen from '../screens/CourtDetailScreen'; // Correct import

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="CourtList"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="CourtList" component={CourtListScreen} />
      <Stack.Screen name="CourtDetail" component={CourtDetailScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;