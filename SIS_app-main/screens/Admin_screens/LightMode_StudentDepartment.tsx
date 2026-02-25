import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar, TextInput 
} from 'react-native';
// CLI projects require react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',     // Light blue header
  background: '#D1DCE8', // Grey-ish background
  pill: '#8EBBFF',       // Input pill color
  darkCard: '#3E76B1',   // Dark blue expanded box
  text: '#5D8AC1',       // Primary muted blue text
};

// 1. Define interface for the section states to satisfy CLI TypeScript strictness
interface OpenSectionsState {
  course: boolean;
  department: boolean;
  admissionYear: boolean;
}

// 2. Explicitly type props for the helper component
interface DropdownPillProps {
  label: string;
  sectionKey: keyof OpenSectionsState;
  openSections: OpenSectionsState;
  toggleSection: (section: keyof OpenSectionsState) => void;
}

const DropdownPill: React.FC<DropdownPillProps> = ({ label, sectionKey, openSections, toggleSection }) => {
  const isOpen = openSections[sectionKey];
  return (
    <View style={styles.accordionContainer}>
      <TouchableOpacity 
        activeOpacity={0.9}
        onPress={() => toggleSection(sectionKey)}
        style={[styles.pill, isOpen && styles.pillOpen]}
      >
        <Text style={styles.pillText}>{label}</Text>
        {isOpen ? (
          <ChevronUp color={COLORS.text} size={28} strokeWidth={3} />
        ) : (
          <ChevronDown color={COLORS.text} size={28} strokeWidth={3} />
        )}
      </TouchableOpacity>
      {isOpen && <View style={styles.expandedBox} />}
    </View>
  );
};

export default function StudentEntryScreen() {
  // 3. Explicitly type the visibility state
  const [openSections, setOpenSections] = useState<OpenSectionsState>({
    course: true,
    department: false,
    admissionYear: true
  });

  const toggleSection = (section: keyof OpenSectionsState): void => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const textInputs: string[] = [
    "Full Name:", "Enrollment Num :", "DOB :", 
    "Gender :", "Contact Number:", "Email ID :", "Address :"
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* 4. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Student Entry</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Regular Text Input Pills */}
        {textInputs.map((label, index) => (
          <View key={index} style={styles.pill}>
            <TextInput 
              placeholder={label} 
              placeholderTextColor={COLORS.text}
              style={styles.pillText}
            />
          </View>
        ))}

        {/* Dynamic Selection Sections */}
        <DropdownPill 
          label="Course" 
          sectionKey="course" 
          openSections={openSections} 
          toggleSection={toggleSection} 
        />
        <DropdownPill 
          label="Select Department" 
          sectionKey="department" 
          openSections={openSections} 
          toggleSection={toggleSection} 
        />
        <DropdownPill 
          label="Admission Year" 
          sectionKey="admissionYear" 
          openSections={openSections} 
          toggleSection={toggleSection} 
        />

        {/* Submit Action */}
        <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
          <Text style={styles.addButtonText}>Add</Text>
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
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  headerTitle: { fontSize: 22, color: COLORS.text, fontWeight: '600', marginLeft: 15 },
  scrollContent: { padding: 20, paddingBottom: 100 },
  pill: {
    backgroundColor: COLORS.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 35,
    marginBottom: 12, // Native replacement for gap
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
    zIndex: 2,
  },
  pillText: { fontSize: 18, color: COLORS.text, fontWeight: '500', flex: 1 },
  accordionContainer: { marginBottom: 12 },
  expandedBox: {
    backgroundColor: COLORS.darkCard,
    height: 250,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    marginTop: -1,
    elevation: 2,
  },
  addButton: {
    backgroundColor: COLORS.pill,
    paddingVertical: 16,
    borderRadius: 35,
    alignItems: 'center',
    marginTop: 10,
    elevation: 5,
  },
  addButtonText: { fontSize: 22, color: COLORS.text, fontWeight: 'bold' },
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