import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { navigationRef, replace } from './navigationRef';

import { GameProvider } from './src/context/GameContext';

import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddBookScreen from './src/screens/AddBookScreen';
import ReadBookScreen from './src/screens/ReadBookScreen';
import SessionScreen from './src/screens/SessionScreen';
import AddPagesScreen from './src/screens/AddPagesScreen';
import BooksScreen from './src/screens/BooksScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const books = require("./assets/tab/books.png");
const read = require("./assets/tab/read.png");
const options = require("./assets/tab/options.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          let icon;
          let iconColor = focused ? '#fff30aff' : null; 

          if (route.name === 'HomeTab') {
            icon = books;
          } else if (route.name === 'Books') {
            icon = read;
          } else if (route.name === 'Settings') {
            icon = options;
          }

          return (
            <View style={[styles.iconWrapper, { backgroundColor: iconColor }]}>
                <Image source={icon} style={styles.icon} />
            </View>
          ); 
        },
        tabBarActiveTintColor: '#34C759', 
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarShowLabel: true,
      })}
    >
      <Tab.Screen name="Books" component={BooksScreen} options={{ headerShown: false, tabBarLabel: 'Books', }} />
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarLabel: 'Read', }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarLabel: 'Options', }} />
    </Tab.Navigator>
  );
};

export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
  
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };
  
    Linking.getInitialURL().then(handleDeepLink);
  
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });
  
    return () => subscription.remove();
  }, []);

  return (
      <GameProvider>
        <NavigationContainer ref={navigationRef}>
          <StatusBar 
                barStyle="light-content" 
                backgroundColor="transparent" 
                translucent 
              />
          <Stack.Navigator initialRouteName="Preview">
            <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="AddBook" component={AddBookScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ReadBook" component={ReadBookScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Session" component={SessionScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AddPages" component={AddPagesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </GameProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#494848ff", 
    position: "absolute",
    height: 80,
    marginBottom: 40,
    borderRadius: 70,
    marginHorizontal: 10,
  },
  iconWrapper: {
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
    width: 100,
    height: 55,
    borderRadius: 80
  },
  icon: {
    resizeMode: "contain",
    marginBottom: 20,
    color: '#7B7B7D'
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    color: '#ffffffff'
  },
});
