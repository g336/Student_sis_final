import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions, StatusBar } from 'react-native';

const { width } = Dimensions.get('window');

const COLORS = {
  drawerBg: '#8EBBFF',
  headerBg: '#5D8AC1',
  logoText: '#D1DCE8',
  menuText: '#4A76AD',
  overlay: '#D1DCE8',
};

export default function Sidebar() {
  // 1. Explicitly type the array for CLI TypeScript strictness
  const menuItems: string[] = [
    "Home", 
    "Semester Wise Pdf", 
    "View Attendance", 
    "Semester Timetable", 
    "Settings", 
    "Log out"
  ];

  return (
    <View style={styles.container}>
      {/* 2. Added StatusBar management for a native CLI appearance */}
      <StatusBar backgroundColor={COLORS.headerBg} barStyle="light-content" />

      <View style={styles.drawer}>
        {/* Drawer Header */}
        <View style={styles.drawerHeader}>
          <Text style={styles.logoText}>III</Text>
        </View>

        {/* Menu Items List */}
        <View style={styles.menuList}>
          {menuItems.map((item, i) => (
            <TouchableOpacity 
              key={i} 
              style={styles.menuItem}
              activeOpacity={0.7}
            >
              <Text style={styles.menuText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Static Overlay Area */}
      <View style={styles.overlay} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    flexDirection: 'row' 
  },
  drawer: { 
    width: width * 0.8, 
    backgroundColor: COLORS.drawerBg, 
    height: '100%',
    // Added elevation for Android depth
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  drawerHeader: { 
    backgroundColor: COLORS.headerBg, 
    height: 60, 
    justifyContent: 'center', 
    paddingLeft: 20 
  },
  logoText: { 
    color: COLORS.logoText, 
    fontSize: 28, 
    fontWeight: 'bold', 
    letterSpacing: -2 
  },
  menuList: { 
    padding: 30,
  },
  menuItem: {
    marginBottom: 20, // Replacement for 'gap' to ensure compatibility
  },
  menuText: { 
    fontSize: 20, 
    color: COLORS.menuText, 
    fontWeight: '600' 
  },
  overlay: { 
    flex: 1, 
    backgroundColor: COLORS.overlay 
  }
});