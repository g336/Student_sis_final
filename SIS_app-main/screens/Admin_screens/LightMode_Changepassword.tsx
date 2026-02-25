import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar, Modal 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ArrowRight, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',
  background: '#D1DCE8',
  pill: '#8EBBFF',
  text: '#5D8AC1',
  modalOverlay: 'rgba(40, 60, 90, 0.7)', 
};

export default function SettingsScreen() {
  // 1. Explicitly type state variables for CLI TypeScript strictness
  const [isModalVisible, setModalVisible] = useState<boolean>(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />
      
      {/* Settings Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollArea} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>General Settings</Text>
        
        <View style={styles.pill}>
          <Text style={styles.pillText}>Account Settings</Text>
          <ArrowRight color={COLORS.text} />
        </View>
        
        <TouchableOpacity 
          style={styles.pill} 
          activeOpacity={0.8}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.pillText}>Change Password</Text>
          <ArrowRight color={COLORS.text} />
        </TouchableOpacity>
        
        <View style={styles.pill}>
          <Text style={styles.pillText}>Leave Application</Text>
          <ArrowRight color={COLORS.text} />
        </View>
      </ScrollView>

      {/* 3. Replaced conditional view with native Modal component for better CLI performance */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.fullScreenOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.inputRow}>
              <Text style={styles.inputText}>Old Password :</Text>
            </View>
            <View style={styles.inputRow}>
              <Text style={styles.inputText}>New Password :</Text>
            </View>
            <View style={styles.inputRow}>
              <Text style={styles.inputText}>Confirm Password :</Text>
            </View>

            <TouchableOpacity 
              style={styles.closeButton} 
              activeOpacity={0.8}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Footer Nav */}
      <View style={styles.footerWrapper}>
        <View style={styles.footerPill}>
          <Home color={COLORS.text} size={28} />
          <User color={COLORS.text} size={28} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.header, 
    padding: 15, 
    gap: 15 
  },
  headerTitle: { fontSize: 20, color: COLORS.text, fontWeight: '600' },
  scrollArea: { padding: 15 },
  sectionTitle: { color: COLORS.text, fontSize: 18, marginBottom: 15, fontWeight: '500' },
  pill: { 
    backgroundColor: COLORS.pill, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 15, 
    borderRadius: 30, 
    marginBottom: 12,
    elevation: 2, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  pillText: { color: COLORS.text, fontSize: 18 },
  
  fullScreenOverlay: {
    flex: 1,
    backgroundColor: COLORS.modalOverlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '85%',
    backgroundColor: COLORS.background,
    borderRadius: 25,
    padding: 20,
    borderWidth: 1,
    borderColor: '#AABCCA',
    elevation: 10,
  },
  inputRow: {
    backgroundColor: COLORS.header,
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  inputText: { color: COLORS.text, fontSize: 16 },
  closeButton: {
    backgroundColor: COLORS.header,
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  closeBtnText: { color: COLORS.text, fontSize: 20, fontWeight: '700' },
  
  footerWrapper: { position: 'absolute', bottom: 20, left: 20, right: 20 },
  footerPill: { 
    backgroundColor: COLORS.header, 
    height: 55, 
    borderRadius: 30, 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  }
});