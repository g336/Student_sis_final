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
  expanded: '#3E76B1',
  text: '#5D8AC1',
};

// 1. Define interface for the open sections to satisfy CLI TypeScript strictness
interface OpenSectionsState {
  dept: boolean;
  sem: boolean;
}

export default function StudentAttendanceScreen() {
  // 2. Explicitly type the state variable
  const [openSection, setOpenSection] = useState<OpenSectionsState>({ 
    dept: true, 
    sem: false 
  });

  const toggleSection = (key: keyof OpenSectionsState): void => {
    setOpenSection(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Student Attendance</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Select Department Dropdown */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={1}
            onPress={() => toggleSection('dept')}
            style={[styles.dropdownPill, openSection.dept && styles.pillOpen]}
          >
            <Text style={styles.pillText}>Select Department</Text>
            {openSection.dept ? (
              <ChevronUp color={COLORS.text} size={28} strokeWidth={3} />
            ) : (
              <ChevronDown color={COLORS.text} size={28} strokeWidth={3} />
            )}
          </TouchableOpacity>
          {openSection.dept && (
            <View style={styles.expandedBox}>
               <Text style={styles.placeholderText}>Department options will load here.</Text>
            </View>
          )}
        </View>

        {/* Select Semester Dropdown */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={1}
            onPress={() => toggleSection('sem')}
            style={[styles.dropdownPill, openSection.sem && styles.pillOpen]}
          >
            <Text style={[styles.pillText, styles.underline]}>Select Semester</Text>
            {openSection.sem ? (
              <ChevronUp color={COLORS.text} size={28} strokeWidth={3} />
            ) : (
              <ChevronDown color={COLORS.text} size={28} strokeWidth={3} />
            )}
          </TouchableOpacity>
          {openSection.sem && (
            <View style={styles.expandedBox}>
              <Text style={styles.placeholderText}>Semester list will load here.</Text>
            </View>
          )}
        </View>

        {/* View Action Button */}
        <TouchableOpacity style={styles.viewButton} activeOpacity={0.8}>
          <Text style={styles.viewButtonText}>View</Text>
        </TouchableOpacity>
      </ScrollView>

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
    marginLeft: 15, // Replaced gap with marginLeft
  },
  scrollContent: {
    padding: 20,
    paddingTop: 30,
    paddingBottom: 100,
  },
  accordionContainer: {
    marginBottom: 15, // Replaced gap with marginBottom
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
    elevation: 3,
    shadowColor: '#000',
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
  underline: {
    textDecorationLine: 'underline',
  },
  expandedBox: {
    backgroundColor: COLORS.expanded,
    height: 300,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    marginTop: -1,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  placeholderText: {
    color: 'white',
    opacity: 0.6,
    fontSize: 16,
  },
  viewButton: {
    backgroundColor: COLORS.pill,
    paddingVertical: 16,
    borderRadius: 35,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  viewButtonText: {
    fontSize: 22,
    color: COLORS.text,
    fontWeight: 'bold',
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