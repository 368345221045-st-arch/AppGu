import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeScreen" 
        component={HomeScreen} 
        options={{ title: 'หน้าหลักโรคติดต่อ' }} 
      />
      <Stack.Screen 
        name="DetailScreen" 
        component={DetailScreen} 
        // 🚨 แก้ไขตรงนี้: เช็คก่อนว่ามี route.params และ disease ส่งมาจริงไหม ถ้าไม่มีให้ใส่ชื่อเริ่มต้นป้องกันแอปพัง
        options={({ route }) => ({ 
          title: route.params?.disease?.name ? route.params.disease.name : 'รายละเอียดโรค' 
        })} 
      />
    </Stack.Navigator>
  );
}