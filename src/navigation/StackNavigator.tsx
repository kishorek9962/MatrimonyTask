import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import MyMatches from '../screens/MyMatches';
import ProfileView from '../screens/ProfileView';
import DailyRecommendation from '../screens/DailyRecommendation';

export type RootStackParamList = {
  WelcomeScreen: undefined;
  MyMatches: undefined;
  ProfileView: { profileId: number };
  DailyRecommendation: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const StackNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="WelcomeScreen"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4CAF50',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="WelcomeScreen" 
          component={WelcomeScreen}
          options={{
            headerShown: false
          }}
        />
        <Stack.Screen 
          name="MyMatches" 
          component={MyMatches}
          options={{
            headerShown: false
          }}
        />
        <Stack.Screen 
          name="ProfileView" 
          component={ProfileView}
          options={{
            headerShown: false
          }}
        />
        <Stack.Screen 
          name="DailyRecommendation" 
          component={DailyRecommendation}
          options={{
            headerShown: false
          }}
        />
              </Stack.Navigator>
            </NavigationContainer>
          );
        };

export default StackNavigator;
