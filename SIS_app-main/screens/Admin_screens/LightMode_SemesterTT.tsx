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
  contentBox: '#3E76B1', 
  text: '#5D8AC1',
};

// 1. Define interface for the open states to satisfy CLI TypeScript strictness
interface OpenStates {
  [key: number]: boolean;
}

export default function SemesterTimetable() {
  // 2. Explicitly type the state
  const [openStates, setOpenStates] = useState<OpenStates>({
    0: true, // Sem 1 open by default
    1: true  // Sem 2 open by default
  });

  const toggleSection = (index: number): void => {
    setOpenStates(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const semesters: string[] = ["Sem 1", "Sem 2"];

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Semester Timetable</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {semesters.map((sem, index) => {
          const isOpen = openStates[index];
          
          return (
            <View key={index} style={styles.accordionContainer}>
              <TouchableOpacity 
                activeOpacity={1}
                onPress={() => toggleSection(index)}
                style={[
                  styles.semesterPill,
                  isOpen && styles.pillOpen
                ]}
              >
                <Text style={[styles.pillText, isOpen && styles.underlineText]}>
                  {sem}
                </Text>
                {isOpen ? (
                  <ChevronUp color={COLORS.text} size={24} />
                ) : (
                  <ChevronDown color={COLORS.text} size={24} />
                )}
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.expandedBox}>
                  {/* Content area - No shadows applied here */}
                  <Text style={styles.placeholderText}>Timetable data for {sem} will load here.</Text>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>

      {/* Footer Navigation */}
      <View style={styles.bottomNavWrapper}>
        <View style={styles.bottomNavPill}>
          <Home color={COLORS.text} size={28} />
          <View style={styles.userActiveIndicator}>
            <User color={COLORS.text} size={28} />
          </View>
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
    paddingVertical: 12,
    paddingHorizontal: 15,
    gap: 15,
  },
  headerTitle: { 
    fontSize: 20, 
    color: COLORS.text, 
    fontWeight: '600' 
  },
  content: { 
    padding: 15, 
  },
  accordionContainer: {
    marginBottom: 15, // Replaced gap with marginBottom for broader compatibility
  },
  semesterPill: {
    backgroundColor: COLORS.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 30,
    elevation: 2, // Light elevation for the pill itself
  },
  pillOpen: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    elevation: 0,
  },
  pillText: { 
    fontSize: 18, 
    color: COLORS.text, 
    fontWeight: '500' 
  },
  underlineText: { 
    textDecorationLine: 'underline' 
  },
  expandedBox: {
    backgroundColor: COLORS.contentBox,
    height: 300,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginTop: -1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'white',
    opacity: 0.6,
    fontSize: 16,
    textAlign: 'center',
  },
  bottomNavWrapper: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  bottomNavPill: {
    backgroundColor: COLORS.header,
    height: 55,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  userActiveIndicator: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.text,
    paddingBottom: 2,
  }
});