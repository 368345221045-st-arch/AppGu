// screens/SettingsScreen.js
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import styles from '../Styles/AppStyle'; // ดึงสไตล์ส่วนกลางมาใช้งาน

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.settingsContainer}>
      <Text style={styles.homeHeader}>⚙️ การตั้งค่าระบบ</Text>

      {/* บล็อกที่ 1: การแสดงผลและเสียง (สำคัญมากสำหรับผู้สูงอายุ) */}
      <View style={styles.settingsSection}>
        <Text style={styles.settingsSectionTitle}>👁️ การแสดงผลและเสียง</Text>
        <View style={styles.settingsCard}>
          
          <TouchableOpacity style={[styles.settingsRow, styles.settingsRowBorder]}>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsIcon}>🔎</Text>
              <Text style={styles.settingsLabel}>ขนาดตัวอักษร</Text>
            </View>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsValue}>ใหญ่พิเศษ</Text>
              <Text style={styles.settingsRightArrow}>▶️</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingsRow}>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsIcon}>🔊</Text>
              <Text style={styles.settingsLabel}>ความเร็วเสียงพูดอธิบาย</Text>
            </View>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsValue}>ปกติ (0.9)</Text>
              <Text style={styles.settingsRightArrow}>▶️</Text>
            </View>
          </TouchableOpacity>

        </View>
      </View>

      {/* บล็อกที่ 2: ความช่วยเหลือและข้อมูลแอป */}
      <View style={styles.settingsSection}>
        <Text style={styles.settingsSectionTitle}>ℹ️ ความช่วยเหลือ</Text>
        <View style={styles.settingsCard}>

          <TouchableOpacity style={[styles.settingsRow, styles.settingsRowBorder]}>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsIcon}>📖</Text>
              <Text style={styles.settingsLabel}>คู่มือการใช้งานแอป</Text>
            </View>
            <Text style={styles.settingsRightArrow}>▶️</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingsRow, styles.settingsRowBorder]}>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsIcon}>📞</Text>
              <Text style={styles.settingsLabel}>สายด่วนกรมควบคุมโรค</Text>
            </View>
            <View style={styles.settingsLeftSection}>
              <Text style={[styles.settingsValue, {color: '#D32F2F', fontWeight: 'bold'}]}>1422</Text>
              <Text style={styles.settingsRightArrow}>▶️</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingsRow}>
            <View style={styles.settingsLeftSection}>
              <Text style={styles.settingsIcon}>✨</Text>
              <Text style={styles.settingsLabel}>เวอร์ชันแอปพลิเคชัน</Text>
            </View>
            <Text style={styles.settingsValue}>v1.0.0</Text>
          </TouchableOpacity>

        </View>
      </View>

    </ScrollView>
  );
}