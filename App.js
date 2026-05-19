import React from 'react';
import { Text } from 'react-native';
import Styles from './Styles/AppStyle'

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack     from './navigation/HomeStack';
import SettingScreen from './screens/SettingScreen';
import ProfileScreen from './screens/ProfileScreen';
const Tab = createBottomTabNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen  
          name="HomeTab"            component={HomeStack}
          options={{ tabBarLabel: 'หน้าแรก', 
                   tabBarIcon: () => <Text>🏠</Text> }}
        />  
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{tabBarLabel: 'โปรไฟล์',tabBarIcon: () => <Text>👤</Text>,
          headerShown: true,
          headerTitle: 'โปรไฟล์ของฉัน'
  }}
        />

       <Tab.Screen
          name="SettingTab"  component={SettingScreen}
          options={{ tabBarLabel: 'ตั้งค่า',    tabBarIcon: () => <Text>⚙️</Text>,
          headerShown: true,    headerTitle: 'ตั้งค่า' }}
/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
 