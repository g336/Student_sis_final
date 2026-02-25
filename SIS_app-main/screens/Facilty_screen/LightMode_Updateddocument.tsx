import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, TextInput, StatusBar 
} from 'react-native';
// CLI requires react-native-svg to render Lucide icons correctly
import { Menu, ChevronDown, ChevronUp } from 'lucide-react-native';

const COLORS = {
  header: '#82B7FF',       // Light blue header
  background: '#D1DCE8',   // Soft grayish-blue background
  pill: '#82B7FF',         // Blue pill color
  darkCard: '#3B6A9F',     // Darker blue for expanded Documents area
  text: '#3B6A9F',         // Dark blue text and placeholders
  whiteText: '#FFFFFF',
};

export default function UpdateProfileScreen() {
  // 1. Explicitly type state for CLI TypeScript consistency
  const [isDocumentsOpen, setIsDocumentsOpen] = useState<boolean>(true);

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar management for native visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Menu color={COLORS.text} size={36} strokeWidth={2.5} />
        <Text style={styles.headerTitle}>Update Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Standard Name Input */}
        <View style={styles.inputPill}>
          <TextInput 
            placeholder="Name :" 
            placeholderTextColor={COLORS.text} 
            style={styles.inputText} 
          />
        </View>

        {/* Large Contact Input */}
        <View style={[styles.inputPill, styles.largeInput]}>
          <TextInput 
            placeholder="Contact :" 
            placeholderTextColor={COLORS.text} 
            style={styles.inputText} 
            multiline
            textAlignVertical="top" // Essential for multiline text positioning in CLI
          />
        </View>

        {/* Large Address Input */}
        <View style={[styles.inputPill, styles.largeInput]}>
          <TextInput 
            placeholder="Address :" 
            placeholderTextColor={COLORS.text} 
            style={styles.inputText} 
            multiline
            textAlignVertical="top"
          />
        </View>

        {/* Apply Button */}
        <TouchableOpacity style={styles.applyButton} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Apply</Text>
        </TouchableOpacity>

        {/* Dynamic Documents Accordion */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => setIsDocumentsOpen(!isDocumentsOpen)}
            style={[styles.dropdownPill, isDocumentsOpen && styles.pillOpen]}
          >
            <Text style={styles.dropdownText}>Documents</Text>
            {isDocumentsOpen ? (
              <ChevronUp color={COLORS.text} size={30} strokeWidth={2.5} />
            ) : (
              <ChevronDown color={COLORS.text} size={30} strokeWidth={2.5} />
            )}
          </TouchableOpacity>
          
          {/* Expanded Documents Content */}
          {isDocumentsOpen && (
            <View style={styles.expandedBox}>
              <Text style={styles.placeholderText}>No documents uploaded yet.</Text>
            </View>
          )}
        </View>

      </ScrollView>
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
  scrollContent: { 
    padding: 20, 
    paddingBottom: 50 
  },

  // Input Styles
  inputPill: { 
    backgroundColor: COLORS.pill, 
    paddingVertical: 15, 
    paddingHorizontal: 25, 
    borderRadius: 30,
    marginBottom: 15, // Using marginBottom instead of gap for older CLI support
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  largeInput: { 
    height: 150, 
    paddingTop: 15 
  },
  inputText: { 
    fontSize: 22, 
    color: COLORS.text, 
    flex: 1
  },

  // Button Styles
  applyButton: { 
    backgroundColor: COLORS.pill, 
    paddingVertical: 16, 
    borderRadius: 30, 
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  buttonText: { 
    fontSize: 22, 
    color: COLORS.text, 
    fontWeight: '600'
  },

  // Accordion Styles
  accordionContainer: { 
    marginTop: 5 
  },
  dropdownPill: { 
    backgroundColor: COLORS.pill, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 16, 
    paddingHorizontal: 25, 
    borderRadius: 30,
    elevation: 3,
  },
  pillOpen: { 
    borderBottomLeftRadius: 0, 
    borderBottomRightRadius: 0,
    elevation: 0,
    shadowOpacity: 0
  },
  dropdownText: { 
    fontSize: 20, 
    color: COLORS.text 
  },
  expandedBox: { 
    backgroundColor: COLORS.darkCard, 
    height: 120, 
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30, 
    marginTop: -1,
    justifyContent: 'center',
  },
  placeholderText: { 
    color: 'rgba(255,255,255,0.7)', 
    fontSize: 16, 
    textAlign: 'center'
  },
});