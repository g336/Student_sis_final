import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar 
} from 'react-native';
// CLI projects require react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',
  background: '#D1DCE8',
  pill: '#8EBBFF',
  darkCard: '#3E76B1',
  text: '#5D8AC1',
};

export default function FacultyAttendanceScreen() {
  // 1. Explicitly type state for CLI TypeScript strictness
  const [openSection, setOpenSection] = useState<string | null>(null);

  // 2. Typed parameter for the toggle function
  const toggleSection = (section: string): void => {
    setOpenSection(openSection === section ? null : section);
  };

  const dropdowns: string[] = ["Select Department", "Select Semester", "Select Faculty Name"];

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Faculty Attendance</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Dynamic Dropdowns */}
        {dropdowns.map((label, index) => (
          <View key={index} style={styles.accordionContainer}>
            <TouchableOpacity 
              activeOpacity={0.9}
              onPress={() => toggleSection(label)}
              style={[
                styles.dropdownPill, 
                openSection === label && styles.pillOpen
              ]}
            >
              <Text style={styles.pillText}>{label}</Text>
              {openSection === label ? (
                <ChevronUp color={COLORS.text} size={28} />
              ) : (
                <ChevronDown color={COLORS.text} size={28} />
              )}
            </TouchableOpacity>
            
            {/* Expanded Dark Blue Box */}
            {openSection === label && (
              <View style={styles.expandedBox}>
                <Text style={styles.placeholderText}>Select an option below...</Text>
              </View>
            )}
          </View>
        ))}

        {/* View Action Button */}
        <TouchableOpacity style={styles.viewButton} activeOpacity={0.8}>
          <Text style={styles.viewButtonText}>View</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Floating Footer Navigation */}
      <View style={styles.footerWrapper}>
        <View style={styles.footerPill}>
          <TouchableOpacity activeOpacity={0.6}>
             <Home color={COLORS.text} size={30} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.6}>
             <User color={COLORS.text} size={30} />
          </TouchableOpacity>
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
  scrollContent: { 
    padding: 20, 
    paddingBottom: 100 
  },
  dropdownPill: { 
    backgroundColor: COLORS.pill, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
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
  accordionContainer: { marginBottom: 12 },
  expandedBox: { 
    backgroundColor: COLORS.darkCard, 
    height: 180, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30, 
    marginTop: -1,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  placeholderText: { color: 'white', opacity: 0.6, fontSize: 16 },
  viewButton: { 
    backgroundColor: COLORS.pill, 
    padding: 16, 
    borderRadius: 30, 
    alignItems: 'center', 
    marginTop: 20,
    elevation: 5,
  },
  viewButtonText: { fontSize: 22, color: COLORS.text, fontWeight: 'bold' },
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