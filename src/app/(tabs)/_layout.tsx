import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Home, Settings } from "lucide-react-native";
import { Ionicons } from '@expo/vector-icons';

const TabsLayout = () => {
  return (
    <Tabs 
        screenOptions={{
            tabBarActiveTintColor: "red",
            tabBarInactiveTintColor: "green",
            tabBarStyle: {
                backgroundColor: "#1e293b",
                borderTopWidth: 1,
                borderTopColor: "yellow",
                height: 90,
                paddingBottom: 10,
                paddingTop: 10,
            },
            tabBarLabelStyle: {
                fontSize: 14,
                fontWeight: "600",
            },
            headerShown: false,
        }}
    >
        <Tabs.Screen 
            name='index'
            options={{
                title:"Todo",
                tabBarIcon: ({color,size}) => {
                   <Home color={color} size={size} />
                }
            }}
        />
        <Tabs.Screen 
            name='settings'
            options={{
                title:"Settings",
                tabBarIcon: ({color,size}) => {
                   <Settings color={color} size={size} />
                }
            }}
        />
    </Tabs>
  )
}

export default TabsLayout