import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF', 
  background: '#D1DCE8', 
  pill: '#8EBBFF',
  darkCard: '#3E76B1', 
  text: '#5D8AC1', 
  white: '#FFFFFF'
};

// 1. Define types for attendance records to satisfy CLI TypeScript strictness
interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent';
}

export default function FacultyAttendanceScreen() {
  // 2. Explicitly type state variables
  const [isAttendanceOpen, setIsAttendanceOpen] = useState<boolean>(true);

  const attendanceData: AttendanceRecord[] = [
    { date: '10 Oct 2023', status: 'Present' },
    { date: '11 Oct 2023', status: 'Present' },
    { date: '12 Oct 2023', status: 'Absent' },
    { date: '13 Oct 2023', status: 'Present' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Added StatusBar management for a consistent native look */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Faculty Attendance</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.accordionContainer}>
          
          {/* Tappable Header to Toggle Drawer */}
          <TouchableOpacity 
            style={[styles.dropdownPill, isAttendanceOpen && styles.pillOpen]} 
            activeOpacity={0.9}
            onPress={() => setIsAttendanceOpen(!isAttendanceOpen)}
          >
            <Text style={styles.pillText}>Attendance</Text>
            {isAttendanceOpen ? (
              <ChevronUp color={COLORS.text} size={28} />
            ) : (
              <ChevronDown color={COLORS.text} size={28} />
            )}
          </TouchableOpacity>
          
          {/* Conditionally Rendered Content Box */}
          {isAttendanceOpen && (
            <View style={styles.expandedBoxResult}>
              <ScrollView 
                nestedScrollEnabled={true} 
                style={styles.listContainer}
                showsVerticalScrollIndicator={false}
              >
                {attendanceData.map((item, index) => (
                  <View key={index} style={styles.recordRow}>
                    <Text style={styles.recordText}>{item.date}</Text>
                    <Text style={[
                      styles.recordText, 
                      { color: item.status === 'Absent' ? '#FF6B6B' : '#4CAF50' }
                    ]}>
                      {item.status}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
          
        </View>
      </ScrollView>

      {/* Floating Bottom Navigation Bar */}
      <View style={styles.footerWrapper}>
        <View style={styles.footerPill}>
          <Home color={COLORS.text} size={30} />
          <User color={COLORS.text} size={30} />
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
  headerTitle: { fontSize: 22, color: COLORS.text, fontWeight: '600' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  dropdownPill: { 
    backgroundColor: COLORS.pill, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 15, 
    borderRadius: 30,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  pillOpen: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, elevation: 0 },
  pillText: { fontSize: 18, color: COLORS.text, fontWeight: '500' },
  accordionContainer: { marginBottom: 5 },
  expandedBoxResult: { 
    backgroundColor: COLORS.darkCard, 
    height: 450, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30, 
    marginTop: -1,
    elevation: 2,
  },
  listContainer: { padding: 20 },
  recordRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: 'rgba(255,255,255,0.2)' 
  },
  recordText: { color: COLORS.white, fontSize: 16, fontWeight: '500' },
  footerWrapper: { position: 'absolute', bottom: 25, left: 20, right: 20 },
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
});