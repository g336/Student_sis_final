import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, Switch, SafeAreaView, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ArrowRight, Home, User } from 'lucide-react-native';

const BLUE_LIGHT = '#8EBBFF';
const BG_COLOR = '#D1DCE8';
const TEXT_COLOR = '#4A76AD';

// 1. Explicitly typed props for CLI TypeScript strictness
interface SettingItemProps {
  label: string;
  isToggle?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({ label, isToggle }) => {
  const [isEnabled, setIsEnabled] = useState<boolean>(false);

  return (
    <TouchableOpacity 
      style={styles.itemContainer} 
      activeOpacity={0.8} 
      disabled={isToggle}
    >
      <Text style={styles.itemText}>{label}</Text>
      {isToggle ? (
        <Switch
          trackColor={{ false: '#767577', true: TEXT_COLOR }}
          thumbColor={isEnabled ? '#f4f3f4' : '#f4f3f4'}
          onValueChange={() => setIsEnabled(!isEnabled)}
          value={isEnabled}
        />
      ) : (
        <ArrowRight color={TEXT_COLOR} size={24} strokeWidth={3} />
      )}
    </TouchableOpacity>
  );
};

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={BLUE_LIGHT} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={TEXT_COLOR} size={28} strokeWidth={3} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>General Settings</Text>
        
        <SettingItem label="Account Settings" />
        <SettingItem label="Change Password" />
        <SettingItem label="Leave Application" />
        <SettingItem label="Dark Mode" isToggle />
        <SettingItem label="Exam reminder" isToggle />
        <SettingItem label="Attendance alert" isToggle />
      </View>

      {/* Bottom Nav */}
      <View style={styles.bottomNavWrapper}>
        <View style={styles.bottomNav}>
          <TouchableOpacity activeOpacity={0.6}>
            <Home color={TEXT_COLOR} size={30} />
          </TouchableOpacity>
          <View style={styles.userIconCircle}>
            <TouchableOpacity activeOpacity={0.6}>
              <User color={TEXT_COLOR} size={24} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BLUE_LIGHT,
    padding: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginLeft: 15, // Replaced gap with marginLeft for header spacing
  },
  content: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    color: TEXT_COLOR,
    fontWeight: '500',
    marginBottom: 15,
  },
  itemContainer: {
    backgroundColor: BLUE_LIGHT,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginBottom: 12,
    // Android Shadow
    elevation: 3,
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  itemText: {
    fontSize: 18,
    color: TEXT_COLOR,
    fontWeight: '500',
  },
  bottomNavWrapper: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  bottomNav: {
    backgroundColor: BLUE_LIGHT,
    height: 55,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  userIconCircle: {
    borderBottomWidth: 2,
    borderBottomColor: TEXT_COLOR,
    paddingBottom: 2,
  }
});