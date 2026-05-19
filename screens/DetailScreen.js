// screens/DetailScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Audio } from 'expo-av'; 
import { DISEASES_DATA } from '../Data/Data'; 
import styles from '../Styles/AppStyle'; 

export default function DetailScreen({ route, navigation }) {
  const disease = route.params?.disease;
  const [sound, setSound] = useState(null);

  async function playSound() {
    try {
      if (sound) {
        await sound.unloadAsync();
      }
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: disease.soundUrl },
        { shouldPlay: true }
      );
      setSound(newSound);
      await newSound.playAsync();
    } catch (error) {
      console.log('ไม่สามารถโหลดไฟล์เสียงได้:', error);
    }
  }

  async function stopSound() {
    if (sound) {
      await sound.stopAsync();
    }
  }

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  if (!disease) {
    return (
      <View style={styles.detailErrorContainer}>
        <Text style={styles.detailErrorText}>⚠️ ไม่พบข้อมูลโรค</Text>
        <TouchableOpacity style={styles.detailErrorButton} onPress={() => navigation.navigate('HomeScreen')}>
          <Text style={styles.detailButtonText}>กลับไปที่หน้าหลัก</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const nextId = (parseInt(disease.id) + 1).toString();
  const nextDisease = DISEASES_DATA.find(item => item.id === nextId);

  return (
    <ScrollView contentContainerStyle={styles.detailContainer}>
      <Image source={{ uri: disease.imageUrl }} style={styles.detailImage} />
      <Text style={styles.detailTitle}>{disease.name}</Text>
      
      {/* 🟡 ปุ่มเล่นเสียงสีทองสไตล์ Luxury หนาเด่นชัด */}
      <TouchableOpacity style={styles.detailSoundButton} onPress={playSound}>
        <Text style={styles.detailSoundButtonText}>🔊 กดเพื่อฟังเสียงอธิบาย (สำหรับผู้สูงอายุ)</Text>
      </TouchableOpacity>

      {/* บล็อกข้อมูลตัวอักษรใหญ่พิเศษ อ่านง่ายสบายตา */}
      <View style={styles.detailInfoBox}>
        <Text style={styles.detailSectionTitle}>🔴 รายละเอียดโรค:</Text>
        <Text style={styles.detailText}>{disease.detail}</Text>

        <Text style={styles.detailSectionTitle}>⚠️ อาการสำคัญ:</Text>
        <Text style={styles.detailText}>{disease.symptoms}</Text>
        
        <Text style={styles.detailSectionTitle}>🟢 การป้องกันและการดูแลรักษา:</Text>
        <Text style={styles.detailText}>{disease.prevention}</Text>
      </View>

      {/* โซนปุ่มกดขนาดใหญ่ด้านล่างสุด */}
      <View style={styles.detailButtonContainer}>
        {nextDisease ? (
          <TouchableOpacity 
            style={styles.detailNextButton} 
            onPress={async () => { await stopSound(); navigation.push('DetailScreen', { disease: nextDisease }); }}
          >
            <Text style={styles.detailButtonText}>อ่านโรคถัดไป: {nextDisease.name} ➡️</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[styles.detailNextButton, { backgroundColor: '#606F7B' }]} 
            onPress={async () => { await stopSound(); navigation.popToTop(); }}
          >
            <Text style={styles.detailButtonText}>🔄 อ่านครบแล้ว กลับหน้าหลัก</Text>
          </TouchableOpacity>
        )}

        {/* 🟠 ปุ่มกลับหน้าหลักโทนส้มทองอำพันหรูหรา มองเห็นง่าย เหมาะกับสายตาผู้สูงอายุ */}
        <TouchableOpacity 
          style={[styles.detailNextButton, { backgroundColor: '#E08524', marginTop: 12 }]} 
          onPress={async () => { 
            await stopSound(); 
            navigation.popToTop(); 
          }}
        >
          <Text style={styles.detailButtonText}>🏠 กลับสู่หน้าหลักหลัก</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}