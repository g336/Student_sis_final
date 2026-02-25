import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar, TextInput 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',     // Light blue header
  background: '#D1DCE8', // Grey-ish background
  pill: '#8EBBFF',       // Input pill color
  darkCard: '#3E76B1',   // Dark blue expanded card
  text: '#5D8AC1',       // Primary muted blue text
};

// 1. Define interface for section states to satisfy CLI TypeScript strictness
interface OpenSections {
  designation: boolean;
  department: boolean;
  qualification: boolean;
}

export default function FacultyEntry() {
  // 2. Explicitly type the state
  const [openSections, setOpenSections] = useState<OpenSections>({
    designation: false,
    department: false,
    qualification: true 
  });

  const toggleSection = (key: keyof OpenSections): void => {
    setOpenSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const inputFields: string[] = [
    "Full Name:", "Employee ID :", "DOB :", 
    "Gender :", "Contact Number:", "Email ID :", "Address :"
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Faculty Entry</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {inputFields.map((label, index) => (
          <View key={index} style={styles.inputPill}>
            {/* Added TextInput for actual data entry in CLI */}
            <TextInput 
              placeholder={label} 
              placeholderTextColor={COLORS.text}
              style={styles.inputText}
            />
          </View>
        ))}

        {/* --- DESIGNATION SECTION --- */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => toggleSection('designation')}
            style={[styles.dropdownPill, openSections.designation && styles.pillOpen]}
          >
            <Text style={styles.inputText}>Designation</Text>
            {openSections.designation ? <ChevronUp color={COLORS.text} size={28} /> : <ChevronDown color={COLORS.text} size={28} />}
          </TouchableOpacity>
          {openSections.designation && <View style={styles.expandedBox} />}
        </View>

        {/* --- DEPARTMENT SECTION --- */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => toggleSection('department')}
            style={[styles.dropdownPill, openSections.department && styles.pillOpen]}
          >
            <Text style={styles.inputText}>Department</Text>
            {openSections.department ? <ChevronUp color={COLORS.text} size={28} /> : <ChevronDown color={COLORS.text} size={28} />}
          </TouchableOpacity>
          {openSections.department && <View style={styles.expandedBox} />}
        </View>

        {/* --- QUALIFICATION SECTION --- */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => toggleSection('qualification')}
            style={[styles.dropdownPill, openSections.qualification && styles.pillOpen]}
          >
            <Text style={styles.inputText}>Qualification</Text>
            {openSections.qualification ? <ChevronUp color={COLORS.text} size={28} /> : <ChevronDown color={COLORS.text} size={28} />}
          </TouchableOpacity>
          {openSections.qualification && <View style={styles.expandedBox} />}
        </View>

        <View style={styles.inputPill}>
           <TextInput 
              placeholder="Joining Date :" 
              placeholderTextColor={COLORS.text}
              style={styles.inputText}
            />
        </View>

        <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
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
    paddingVertical: 12, 
    paddingHorizontal: 15, 
    gap: 15 
  },
  headerTitle: { fontSize: 22, color: COLORS.text, fontWeight: '600' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  inputPill: { 
    backgroundColor: COLORS.pill, 
    paddingVertical: 10, 
    paddingHorizontal: 25, 
    borderRadius: 35,
    marginBottom: 12, // Native replacement for gap
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  dropdownPill: { 
    backgroundColor: COLORS.pill, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 14, 
    paddingHorizontal: 25, 
    borderRadius: 35,
    elevation: 3,
  },
  pillOpen: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, elevation: 0 },
  inputText: { fontSize: 18, color: COLORS.text, fontWeight: '500', flex: 1 },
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