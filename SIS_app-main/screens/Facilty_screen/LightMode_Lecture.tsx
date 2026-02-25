import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar 
} from 'react-native';
// CLI requires react-native-svg to render Lucide icons correctly
import { Menu, Book, Home, User, FileText } from 'lucide-react-native';

const COLORS = {
  header: '#82B7FF',       // Light blue header
  background: '#D1DCE8',   // Soft grayish-blue background
  darkBlue: '#3B6A9F',     // Dark blue for day pills and main content area
  text: '#3B6A9F',         // Dark blue text for header
  whiteText: '#FFFFFF',    // White text for inner content
};

export default function LectureScreen() {
  // 1. Explicitly type the state as a string to satisfy CLI TypeScript strictness
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const daysOfWeek: string[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Menu color={COLORS.text} size={36} strokeWidth={2.5} />
        <Text style={styles.headerTitle}>Lecture</Text>
      </View>

      {/* Horizontal Day Selector */}
      <View style={styles.daySelectorContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollDays}>
          {daysOfWeek.map((day, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.dayPill, 
                selectedDay === day && styles.activeDayPill
              ]}
              onPress={() => setSelectedDay(day)}
              activeOpacity={0.8}
            >
              <Text style={styles.dayText}>{day}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainContentArea}>
        <ScrollView contentContainerStyle={styles.innerScrollContent} showsVerticalScrollIndicator={false}>
          {/* Dynamic content for the selected day */}
          <Text style={styles.placeholderText}>
            No lectures scheduled for {selectedDay}.
          </Text>
        </ScrollView>
      </View>

      {/* Floating Navigation Bar */}
      <View style={styles.footerWrapper}>
        <View style={styles.footerPill}>
          <Book color={COLORS.whiteText} size={28} strokeWidth={2.5} />
          <Home color={COLORS.darkBlue} size={32} strokeWidth={2.5} />
          <User color={COLORS.darkBlue} size={28} strokeWidth={2.5} />
          <FileText color={COLORS.whiteText} size={28} strokeWidth={2.5} />
        </View>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.header, 
    paddingVertical: 15, 
    paddingHorizontal: 15, 
    gap: 15 
  },
  headerTitle: { 
    fontSize: 26, 
    color: COLORS.text, 
    fontWeight: 'bold'
  },
  daySelectorContainer: {
    paddingVertical: 15,
  },
  scrollDays: {
    paddingHorizontal: 15,
    // Note: Use gap: 12 if on RN 0.71+, otherwise use marginHorizontal on the pills
  },
  dayPill: {
    backgroundColor: COLORS.darkBlue,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 20,
    marginRight: 12, // Fallback for gap
  },
  activeDayPill: {
    borderColor: COLORS.whiteText,
    borderWidth: 1,
  },
  dayText: {
    color: COLORS.whiteText,
    fontSize: 20,
  },
  mainContentArea: {
    flex: 1,
    backgroundColor: COLORS.darkBlue,
    marginHorizontal: 15,
    marginBottom: 0,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  innerScrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  placeholderText: { 
    color: 'rgba(255,255,255,0.5)', 
    textAlign: 'center', 
    marginTop: 20 
  },
  footerWrapper: { 
    position: 'absolute', 
    bottom: 25, 
    left: 20, 
    right: 20 
  },
  footerPill: { 
    backgroundColor: COLORS.header, 
    height: 60, 
    borderRadius: 30, 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
});