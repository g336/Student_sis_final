import React from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ArrowRight, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',
  background: '#D1DCE8',
  pill: '#8EBBFF',
  text: '#5D8AC1',
};

export default function ViewAttendance() {
  // Explicitly type the array for CLI TypeScript strictness
  const options: string[] = ["Faculty", "Student"];

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>View Attendance</Text>
      </View>

      <View style={styles.content}>
        {options.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.pill}
            activeOpacity={0.8}
            onPress={() => {}} // Navigation logic here
          >
            <Text style={styles.pillText}>{item}</Text>
            <ArrowRight color={COLORS.text} size={28} strokeWidth={3} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Floating Bottom Navigation */}
      <View style={styles.footerWrapper}>
        <View style={styles.footerPill}>
          <TouchableOpacity activeOpacity={0.6}>
             <Home color={COLORS.text} size={30} />
          </TouchableOpacity>
          <View style={styles.activeIconContainer}>
            <TouchableOpacity activeOpacity={0.6}>
              <User color={COLORS.text} size={30} />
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
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.header,
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  headerTitle: {
    fontSize: 22,
    color: COLORS.text,
    fontWeight: '600',
    marginLeft: 15, // Replaced gap with margin for CLI stability
  },
  content: {
    padding: 20,
  },
  pill: {
    backgroundColor: COLORS.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 35,
    marginBottom: 15, // Native replacement for gap
    // Shadow/Elevation for high-fidelity look
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  pillText: {
    fontSize: 20,
    color: COLORS.text,
    fontWeight: '500',
  },
  footerWrapper: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
  },
  footerPill: {
    backgroundColor: COLORS.header,
    height: 60,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  activeIconContainer: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.text,
    paddingBottom: 2,
  }
});