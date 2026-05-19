// screens/HomeScreen.js
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { DISEASES_DATA } from '../Data/Data'; 
import styles from '../Styles/AppStyle'; // 👈 แก้ไขตัวพิมพ์เล็ก-ใหญ่ให้ตรงกับชื่อโฟลเดอร์ของระบบ

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeHeader}>📋 รายการโรคติดต่อที่ต้องระวัง</Text>
      
      <FlatList
        data={DISEASES_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.homeItemCard}
            onPress={() => navigation.navigate('DetailScreen', { disease: item })}
          >
            {/* แสดงรูปภาพที่ดึงลิงก์มาจาก GitHub */}
            <Image source={{ uri: item.imageUrl }} style={styles.homeThumbnail} />
            
            <View style={styles.homeTextContainer}>
              <Text style={styles.homeItemTitle}> {item.name}</Text>
              <Text numberOfLines={1} style={styles.homeItemSubtitle}></Text>
            </View>
            
            <Text style={styles.homeArrow}>➡️</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}