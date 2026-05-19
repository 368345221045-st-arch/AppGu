// Styles/AppStyle.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  // ==========================================
  // 🍷 สไตล์หน้า HomeScreen (หน้าหลัก - เรียบหรูมีระดับ)
  // ==========================================
  homeContainer: { 
    flex: 1, 
    padding: 18, 
    backgroundColor: '#FFFDEB' // 💛 สีเหลืองครีมนวลพาสเทล นุ่มนวลและถนอมสายตา
  },
  homeHeader: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    marginBottom: 25, 
    color: '#420614', // 🍇 สีแดงไวน์เบอร์กันดีเข้มสุดพรีเมียม หัวข้อเด่นชัด
    textAlign: 'center',
    marginTop: 10,
    letterSpacing: 0.5
  },
  homeItemCard: { 
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16, 
    backgroundColor: '#FFFFFF', // กล่องข้อมูลใช้สีขาวเพื่อให้ข้อความอ่านง่ายที่สุด
    borderRadius: 18, 
    marginBottom: 14, 
    // ✨ เส้นกรอบสีส้มน้ำผึ้ง (Warm Honey) ตัดรอบกล่องให้ดูมีมิติหรูหรา
    borderWidth: 2,
    borderColor: '#EAA153', 
    shadowColor: '#420614',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3 
  },
  homeThumbnail: {
    width: 70, 
    height: 70,
    borderRadius: 12,
    marginRight: 15,
    borderWidth: 1.5,
    borderColor: '#EAA153' // เส้นขอบรอบรูปสีส้มน้ำผึ้งเข้าเซ็ต
  },
  homeTextContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  homeItemTitle: { 
    fontSize: 21, 
    fontWeight: 'bold', 
    color: '#B3427D', // 🌸 สีชมพูกลีบบัวแมงเจนตา ตัดสลับให้ชื่อโรคโดดเด่น
    marginBottom: 4
  },
  homeItemSubtitle: {
    fontSize: 15, 
    color: '#5C4A4D', // สีน้ำตาลอมแดงเข้มจางๆ สำหรับซับไตเติล
    lineHeight: 20
  },
  homeArrow: {
    fontSize: 18,
    color: '#B3427D',
    paddingLeft: 5
  },

  // ==========================================
  // 🔮 สไตล์หน้า DetailScreen (หน้ารายละเอียดโรค)
  // ==========================================
  detailContainer: { 
    padding: 20, 
    backgroundColor: '#FFFDEB', // คุมโทนพื้นหลังเหลืองครีมนวลพาสเทล
    alignItems: 'center', 
    flexGrow: 1 
  },
  detailImage: { 
    width: '100%', 
    height: 230, 
    borderRadius: 16, 
    marginBottom: 20, 
    resizeMode: 'cover',
    borderWidth: 2,
    borderColor: '#420614' // กรอบรูปภาพใช้สีแดงไวน์เบอร์กันดีเข้มสุดคมชัด
  },
  detailTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#420614', // หัวข้อโรคใช้สีแดงไวน์เข้มดึงสายตา
    marginBottom: 15, 
    textAlign: 'center' 
  },
  detailSoundButton: { 
    backgroundColor: '#EAA153', // 🍯 ปุ่มเสียงใช้สีส้มน้ำผึ้งอบอุ่น
    paddingVertical: 14, 
    paddingHorizontal: 25, 
    borderRadius: 14, 
    width: '100%', 
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 22, 
    borderWidth: 2,
    borderColor: '#420614', // ตัดขอบปุ่มสีเข้มเบอร์กันดีให้ดูมีดีไซน์
    shadowColor: '#420614',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    elevation: 3
  },
  detailSoundButtonText: { 
    color: '#420614', // ตัวหนังสือสีเข้มอ่านง่ายมากบนปุ่มสว่าง
    fontSize: 17, 
    fontWeight: 'bold' 
  },
  detailInfoBox: { 
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#EAA153', // กล่องเนื้อหาขอบส้มน้ำผึ้ง
    marginBottom: 25
  },
  detailSectionTitle: { 
    fontSize: 19, 
    fontWeight: 'bold', 
    marginTop: 15, 
    color: '#420614', 
    borderLeftWidth: 5, 
    borderLeftColor: '#B3427D', // แถบนำสายตาหน้าหัวข้อสีชมพูกลีบบัวสดใส
    paddingLeft: 10 
  },
  detailText: { 
    fontSize: 16, 
    color: '#4A3B3D', 
    lineHeight: 24, 
    marginTop: 6, 
    paddingLeft: 12 
  },
  detailButtonContainer: { 
    width: '100%', 
    marginTop: 'auto', 
    paddingVertical: 10 
  },
  detailNextButton: { 
    backgroundColor: '#420614', // ปุ่มถัดไปสีแดงไวน์เบอร์กันดีหรูหรา
    padding: 16, 
    borderRadius: 12, 
    width: '100%', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    elevation: 3
  },
  detailNextButtonText: { // แก้ไขและตั้งชื่อสไตล์ให้ตรงกับปุ่มในโค้ดหลักของคุณ
    color: '#FFFDEB', // ตัวอักษรสีครีมนวลสว่าง
    fontSize: 17, 
    fontWeight: 'bold' 
  },
  detailButtonText: { // สไตล์สำรองเพื่อความปลอดภัยของโครงสร้างโค้ดเดิม
    color: '#FFFDEB', 
    fontSize: 17, 
    fontWeight: 'bold' 
  },
  detailErrorContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20, 
    backgroundColor: '#FFFDEB' 
  },
  detailErrorText: { 
    fontSize: 18, 
    color: '#420614' 
  },
  detailErrorButton: { 
    backgroundColor: '#EAA153', 
    padding: 15, 
    borderRadius: 8 
  },

  // ==========================================
  // 👩‍💻 สไตล์หน้า ProfileScreen (การ์ดรายชื่อผู้จัดทำ)
  // ==========================================
  profileScrollContainer: {
    flexGrow: 1,
    backgroundColor: '#FFFDEB',
    paddingBottom: 40
  },
  profileContainer: {
    alignItems: 'center',
    padding: 18
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    marginTop: 15,
    borderWidth: 2,
    borderColor: '#EAA153', // การ์ดผู้จัดทำขอบสีส้มน้ำผึ้งนุ่มนวล
    shadowColor: '#420614',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3
  },
  profileAvatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFFDEB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#420614' // รูปโปรไฟล์ล้อมกรอบเข้มสีแดงไวน์
  },
  profileAvatarText: {
    fontSize: 40
  },
  profileName: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#420614', 
    marginBottom: 6
  },
  profileId: {
    fontSize: 15,
    color: '#B3427D', // รหัสนักศึกษาใช้สีชมพูกลีบบัวชัดเจน
    marginBottom: 15
  },
  profileDivider: {
    width: '100%',
    height: 1.5,
    backgroundColor: '#FFFDEB',
    marginBottom: 15
  },
  profileInfoRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10
  },
  profileInfoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EAA153', // หัวข้อหน้าที่ใช้สีส้มน้ำผึ้งไฮไลท์
    width: 80
  },
  profileInfoValue: {
    fontSize: 16,
    color: '#420614',
    flex: 1,
    lineHeight: 22 
  },

  // ==========================================
  // ⚙️ สไตล์หน้า SettingsScreen (หน้าตั้งค่า)
  // ==========================================
  settingsContainer: {
    flex: 1,
    backgroundColor: '#FFFDEB',
    padding: 18,
  },
  settingsSection: {
    marginBottom: 25,
  },
  settingsSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#420614',
    marginBottom: 10,
    paddingLeft: 5,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#EAA153', // บล็อกตั้งค่าขอบส้มน้ำHoney เข้าเซ็ต
    shadowColor: '#420614',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    elevation: 2,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  settingsRowBorder: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#FFFDEB',
  },
  settingsLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  settingsLabel: {
    fontSize: 17,
    fontWeight: '500',
    color: '#420614',
  },
  settingsValue: {
    fontSize: 15,
    color: '#B3427D',
    marginRight: 6,
  },
  settingsRightArrow: {
    fontSize: 16,
    color: '#EAA153',
  }
});