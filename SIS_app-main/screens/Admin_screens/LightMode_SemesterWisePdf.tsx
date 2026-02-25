import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',      // Light blue header
  background: '#D1DCE8',  // Grey-ish app background
  pill: '#8EBBFF',        // Semester button light blue
  contentBox: '#3E76B1',  // Dark blue expanded area
  text: '#5D8AC1',        // Muted blue text
};

// 1. Define interface for the open sections to satisfy CLI TypeScript strictness
interface OpenSectionsState {
  [key: number]: boolean;
}

export default function SemesterWisePdf() {
  // 2. Explicitly type the state variable
  const [openSections, setOpenSections] = useState<OpenSectionsState>({ 
    0: false, 
    1: true 
  });

  const toggleSection = (index: number): void => {
    setOpenSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const semesters: string[] = ["Sem 1", "Sem 2"];

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Top Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Semester Wise Pdf</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {semesters.map((sem, index) => {
          const isOpen = openSections[index];
          
          return (
            <View key={index} style={styles.accordionContainer}>
              {/* Semester Button (Pill Shape) */}
              <TouchableOpacity 
                activeOpacity={0.9}
                onPress={() => toggleSection(index)}
                style={[
                  styles.pill,
                  isOpen && styles.pillOpen
                ]}
              >
                <Text style={[styles.pillText, isOpen && styles.underline]}>
                  {sem}
                </Text>
                {isOpen ? (
                  <ChevronUp color={COLORS.text} size={28} strokeWidth={3} />
                ) : (
                  <ChevronDown color={COLORS.text} size={28} strokeWidth={3} />
                )}
              </TouchableOpacity>

              {/* Dark Blue Content Area */}
              {isOpen && (
                <View style={styles.expandedBox}>
                   {/* PDF list or content goes here */}
                   <Text style={styles.placeholderText}>Available PDFs will load here.</Text>
                </View>
              )}
            </View>
          );
        })}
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
    marginLeft: 15, // Replaced gap with marginLeft for header spacing
  },
  scrollContent: {
    padding: 15,
    paddingBottom: 100,
  },
  accordionContainer: {
    marginBottom: 20,
  },
  pill: {
    backgroundColor: COLORS.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 35,
    zIndex: 2,
    elevation: 3, // Shadow for Android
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
  underline: {
    textDecorationLine: 'underline',
  },
  expandedBox: {
    backgroundColor: COLORS.contentBox,
    height: 320,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    marginTop: -1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'white',
    fontSize: 16,
    opacity: 0.6,
  },
  footerWrapper: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
  },
  footerPill: {
    backgroundColor: COLORS.header,
    height: 55,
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