// screens/ProfileScreen.js
import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import styles from '../Styles/AppStyle';

export default function ProfileScreen() {
  return (
    <ScrollView contentContainerStyle={styles.profileScrollContainer}>
      <View style={styles.profileContainer}>
        
        <Text style={[styles.homeHeader, {marginTop: 20}]}>👥 รายชื่อผู้จัดทำ</Text>

        {/* --- การ์ดผู้จัดทำคนที่ 1 --- */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatarContainer}>
            {/* เปลี่ยนเป็นรูปภาพจาก URL วงกลมกรอบทองหรูหรา */}
            <Image 
              source={{ uri: 'https://raw.githubusercontent.com/368345221037-st-ux/photo/main/ple.jpg' }} 
              style={{ width: '100%', height: '100%', borderRadius: 50 }} 
            />
          </View>
          <Text style={styles.profileName}>นางสาวอัญชิษา ปิ่นสุข </Text>
          <Text style={styles.profileId}>รหัสนักศึกษา: 368345221045</Text>
          
          <View style={styles.profileDivider} />
          
          <View style={styles.profileInfoRow}>
            <Text style={styles.profileInfoLabel}>หน้าที่:</Text>
            <Text style={styles.profileInfoValue}>ออกแบบ UI และ พัฒนาส่วนหน้าแรก</Text>
          </View>
        </View>

        {/* --- การ์ดผู้จัดทำคนที่ 2 --- */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatarContainer}>
            {/* เปลี่ยนเป็นรูปภาพจาก URL วงกลมกรอบทองหรูหรา */}
            <Image 
              source={{ uri: 'https://raw.githubusercontent.com/368345221037-st-ux/photo/main/kam.jpg' }} 
              style={{ width: '100%', height: '100%', borderRadius: 50 }} 
            />
          </View>
          <Text style={styles.profileName}>นางสาววารุณี มากทิพย์</Text>
          <Text style={styles.profileId}>รหัสนักศึกษา: 368345221045</Text>
          
          <View style={styles.profileDivider} />
          
          <View style={styles.profileInfoRow}>
            <Text style={styles.profileInfoLabel}>หน้าที่:</Text>
            <Text style={styles.profileInfoValue}>จัดการข้อมูล Data และ ระบบเสียง</Text>
          </View>
        </View>

        {/* --- ข้อมูลรายวิชา (ใส่ไว้ท้ายสุดใบเดียว) --- */}
        <View style={[styles.profileCard, {backgroundColor: '#FFFFFF'}]}>
          <View style={styles.profileInfoRow}>
            <Text style={styles.profileInfoLabel}>สาขา:</Text>
            <Text style={styles.profileInfoValue}>เทคโนโลยีสารสนเทศ</Text>
          </View>
          <View style={styles.profileInfoRow}>
            <Text style={styles.profileInfoLabel}>วิชา:</Text>
            <Text style={styles.profileInfoValue}>การพัฒนาแอปพลิเคชันบนอุปกรณ์เคลื่อนที่</Text>
          </View>
        </View>

      </View>
    </ScrollView>
  );
}