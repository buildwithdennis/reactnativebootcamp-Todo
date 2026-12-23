import React from 'react'
import { Tabs } from 'expo-router'
import { Home, Settings } from "lucide-react-native";
import { Ionicons,  } from '@expo/vector-icons';
import useTheme from '../../../hooks/useTheme';


const TabsLayout = () => {
  const {colors} = useTheme();
  return (
    <Tabs 
        screenOptions={{
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: {
                backgroundColor: colors.surface,
                borderTopWidth: 1,
                borderTopColor: colors.border,
                height: 90,
                paddingBottom: 30,
                paddingTop: 10,
            },
            tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: "600",
            },
            headerShown: false,
        }}
    >
        <Tabs.Screen 
            name='index'
            options={{
                title:"Todo",
                tabBarIcon: ({color,size}) => <Ionicons name="flash-outline" size={size} color={String(color)} />
                
            }}
        />
        <Tabs.Screen 
            name='settings'
            options={{title:"Settings",tabBarIcon: ({color,size}) => <Ionicons name="settings" color={String(color)} size={size} />}}
    />
    </Tabs>
  )
}

export default TabsLayout