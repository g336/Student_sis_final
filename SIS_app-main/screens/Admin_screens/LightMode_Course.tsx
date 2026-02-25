import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',     // Light blue header
  background: '#D1DCE8', // Grey-ish background
  pill: '#8EBBFF',       // Selection pill color
  darkCard: '#3E76B1',   // Dark blue expanded card
  text: '#5D8AC1',       // Primary muted blue text
};

export default function CourseScreen() {
  // 1. Explicitly type the state variable as a boolean for CLI TypeScript strictness
  const [isCourseOpen, setIsCourseOpen] = useState<boolean>(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Top Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Course</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Dynamic Select Course Dropdown */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => setIsCourseOpen(!isCourseOpen)}
            style={[
              styles.dropdownPill, 
              isCourseOpen && styles.pillOpen
            ]}
          >
            <Text style={styles.pillText}>Select Course</Text>
            {isCourseOpen ? (
              <ChevronUp color={COLORS.text} size={28} strokeWidth={3} />
            ) : (
              <ChevronDown color={COLORS.text} size={28} strokeWidth={3} />
            )}
          </TouchableOpacity>

          {/* Expanded Dark Blue Box */}
          {isCourseOpen && (
            <View style={styles.expandedBox}>
               {/* Course content or list goes here */}
               <Text style={styles.placeholderText}>Course details will load here.</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Bottom Navigation Bar */}
      <View style={styles.footerWrapper}>
        <View style={styles.footerPill}>
          <Home color={COLORS.text} size={30} />
          <View style={styles.activeIconContainer}>
            <User color={COLORS.text} size={30} />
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
    gap: 15,
  },
  headerTitle: {
    fontSize: 22,
    color: COLORS.text,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Added padding to ensure content clears the floating footer
  },
  accordionContainer: {
    marginBottom: 20,
  },
  dropdownPill: {
    backgroundColor: COLORS.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 35,
    zIndex: 2,
    elevation: 4, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  pillOpen: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    elevation: 0,
  },
  pillText: {
    fontSize: 20,
    color: COLORS.text,
    fontWeight: '500',
  },
  expandedBox: {
    backgroundColor: COLORS.darkCard,
    height: 350, 
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    marginTop: -1, 
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'white',
    fontSize: 16,
    opacity: 0.7,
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
    elevation: 8,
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