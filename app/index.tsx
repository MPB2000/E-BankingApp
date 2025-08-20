import { SessionProvider } from '@/src/context/SessionContext';
import HomeScreen from '@/src/screens/HomeScreen';
import LoginScreen from '@/src/screens/LoginScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

const Stack = createNativeStackNavigator();

const Index: React.FC = () => {
  return (
    <SessionProvider>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </SessionProvider>
  );
};

export default Index;
