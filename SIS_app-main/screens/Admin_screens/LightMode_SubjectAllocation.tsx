import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, TextInput, Modal, StatusBar 
} from 'react-native';
// CLI projects require react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Home, User, CheckCircle2, X } from 'lucide-react-native';

const COLORS = {
  header: '#8EBBFF',
  background: '#D1DCE8',
  pill: '#8EBBFF',
  darkCard: '#3E76B1',
  text: '#5D8AC1',
  white: '#FFFFFF',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

// 1. Define types for the selection state to satisfy CLI TypeScript strictness
interface Selections {
  department: string;
  classroom: string;
}

export default function SubjectAllocationScreen() {
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [selections, setSelections] = useState<Selections>({ 
    department: 'Department', 
    classroom: 'Classroom' 
  });

  const departments: string[] = ["Computer Science", "Mechanical", "Civil", "Electrical"];
  const classrooms: string[] = ["Room 101", "Room 102", "Lab A", "Lab B"];

  const toggleSection = (section: string): void => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleSelect = (section: keyof Selections, value: string): void => {
    setSelections(prev => ({ ...prev, [section]: value }));
    setOpenSection(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Menu color={COLORS.text} size={30} strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Subject Allocation</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Department Dropdown */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => toggleSection('dept')}
            style={[styles.dropdownPill, openSection === 'dept' && styles.pillOpen]}
          >
            <Text style={styles.pillText}>{selections.department}</Text>
            {openSection === 'dept' ? <ChevronUp color={COLORS.text} /> : <ChevronDown color={COLORS.text} />}
          </TouchableOpacity>
          {openSection === 'dept' && (
            <View style={styles.expandedBox}>
              {departments.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.itemRow} 
                  onPress={() => handleSelect('department', item)}
                >
                  <Text style={styles.itemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.inputPill}>
          <TextInput 
            placeholder="Employee Id :" 
            placeholderTextColor={COLORS.text} 
            style={styles.pillText} 
          />
        </View>

        {/* Classroom Dropdown */}
        <View style={styles.accordionContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => toggleSection('room')}
            style={[styles.dropdownPill, openSection === 'room' && styles.pillOpen]}
          >
            <Text style={styles.pillText}>{selections.classroom}</Text>
            {openSection === 'room' ? <ChevronUp color={COLORS.text} /> : <ChevronDown color={COLORS.text} />}
          </TouchableOpacity>
          {openSection === 'room' && (
            <View style={styles.expandedBox}>
              {classrooms.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.itemRow} 
                  onPress={() => handleSelect('classroom', item)}
                >
                  <Text style={styles.itemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Confirm Button */}
        <TouchableOpacity 
          style={styles.confirmButton} 
          onPress={() => setShowPopup(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.confirmText}>Confirm</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Success Popup Modal */}
      <Modal visible={showPopup} transparent animationType="fade" onRequestClose={() => setShowPopup(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeIcon} onPress={() => setShowPopup(false)}>
              <X color={COLORS.text} size={24} />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Subject allocation Successful</Text>
            
            <View style={styles.dataSummary}>
              <Text style={styles.summaryLabel}>Dept: {selections.department}</Text>
              <Text style={styles.summaryLabel}>Room: {selections.classroom}</Text>
            </View>
            
            <View style={styles.iconContainer}>
              <CheckCircle2 color="#4CAF50" size={80} strokeWidth={1.5} />
            </View>

            <TouchableOpacity 
              style={styles.modalCloseButton} 
              onPress={() => setShowPopup(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Footer Navigation */}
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
  scrollContent: { padding: 20, paddingBottom: 100 },
  inputPill: { 
    backgroundColor: COLORS.pill, 
    padding: 15, 
    borderRadius: 30,
    marginBottom: 12,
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
    padding: 15, 
    borderRadius: 30,
    elevation: 3,
  },
  pillOpen: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, elevation: 0 },
  pillText: { fontSize: 18, color: COLORS.text, fontWeight: '500', flex: 1 },
  accordionContainer: { marginBottom: 12 },
  expandedBox: { 
    backgroundColor: COLORS.darkCard, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30, 
    marginTop: -1, 
    paddingVertical: 10,
    elevation: 2,
  },
  itemRow: { 
    paddingVertical: 12, 
    paddingHorizontal: 30, 
    borderBottomWidth: 0.5, 
    borderBottomColor: 'rgba(255,255,255,0.2)' 
  },
  itemText: { color: COLORS.white, fontSize: 16 },
  confirmButton: { 
    backgroundColor: COLORS.pill, 
    padding: 16, 
    borderRadius: 30, 
    alignItems: 'center', 
    marginTop: 30,
    elevation: 5,
  },
  confirmText: { fontSize: 22, color: COLORS.text, fontWeight: 'bold' },
  
  // Modal Styles
  modalOverlay: { 
    flex: 1, 
    backgroundColor: COLORS.overlay, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContent: { 
    width: '85%', 
    backgroundColor: COLORS.white, 
    borderRadius: 30, 
    padding: 25, 
    alignItems: 'center',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  closeIcon: { alignSelf: 'flex-end', marginBottom: 5 },
  modalTitle: { 
    fontSize: 22, 
    color: '#333', 
    textAlign: 'center', 
    marginBottom: 15, 
    fontWeight: 'bold' 
  },
  dataSummary: { marginBottom: 10, alignItems: 'center' },
  summaryLabel: { fontSize: 16, color: COLORS.text, fontWeight: '700' },
  iconContainer: { marginVertical: 15 },
  modalCloseButton: { 
    backgroundColor: COLORS.darkCard, 
    paddingVertical: 12, 
    paddingHorizontal: 55, 
    borderRadius: 25,
    marginTop: 10,
  },
  modalCloseText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },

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