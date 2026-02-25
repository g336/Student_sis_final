import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, TextInput, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',     // Light blue header
  background: '#D1DCE8', // Grey-ish background
  pill: '#8EBBFF',       // Input pill color
  text: '#5D8AC1',       // Primary muted blue text
};

export default function SubjectEntryScreen() {
  // 1. Explicitly type state variables for CLI TypeScript strictness
  const [subjectName, setSubjectName] = useState<string>('');
  const [subjectCode, setSubjectCode] = useState<string>('');
  const [uploadDate, setUploadDate] = useState<string>('');

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Top Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Subject Entry</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Subject Name Input */}
        <View style={styles.inputPill}>
          <TextInput
            style={styles.inputText}
            placeholder="Subject Name:"
            placeholderTextColor={COLORS.text}
            value={subjectName}
            onChangeText={setSubjectName}
          />
        </View>

        {/* Subject Code Input */}
        <View style={styles.inputPill}>
          <TextInput
            style={styles.inputText}
            placeholder="Subject Code :"
            placeholderTextColor={COLORS.text}
            value={subjectCode}
            onChangeText={setSubjectCode}
          />
        </View>

        {/* Subject Upload Date Input */}
        <View style={styles.inputPill}>
          <TextInput
            style={styles.inputText}
            placeholder="Subject Upload Date :"
            placeholderTextColor={COLORS.text}
            value={uploadDate}
            onChangeText={setUploadDate}
          />
        </View>

        {/* Add Action Button */}
        <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Floating Bottom Navigation Bar */}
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
    marginLeft: 15, // Native replacement for gap
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  inputPill: {
    backgroundColor: COLORS.pill,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 35,
    borderWidth: 1.5,
    borderColor: '#5D8AC1',
    marginBottom: 15, // Consistent spacing for CLI
    // Shadow/Elevation for high-fidelity look
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  inputText: {
    fontSize: 18,
    color: COLORS.text,
    fontWeight: '500',
    flex: 1,
  },
  addButton: {
    backgroundColor: COLORS.pill,
    paddingVertical: 16,
    borderRadius: 35,
    alignItems: 'center',
    marginTop: 200, // Adjusted to balance screen layout
    elevation: 5,
  },
  addButtonText: {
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