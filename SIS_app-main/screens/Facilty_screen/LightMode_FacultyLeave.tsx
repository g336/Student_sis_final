import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TouchableOpacity, SafeAreaView, 
  ScrollView, TextInput, Modal, StatusBar 
} from 'react-native';
// CLI requires react-native-svg as a peer dependency for Lucide icons
import { Menu, ChevronDown, ChevronUp, Check } from 'lucide-react-native';

const COLORS = {
  header: '#82B7FF',       
  background: '#D1DCE8',   
  pill: '#82B7FF',         
  darkCard: '#3B6A9F',     
  text: '#3B6A9F',         
  whiteText: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.4)',
  modalCard: '#E2EAF2',
};

export default function FacultyLeaveScreen() {
  // 1. Explicitly type state variables for CLI TypeScript strictness
  const [openSection, setOpenSection] = useState<string | null>(null); 
  const [showSuccess, setShowSuccess] = useState<boolean>(false); 

  const toggleSection = (section: string): void => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 2. Added StatusBar for native CLI visual consistency */}
      <StatusBar backgroundColor={COLORS.header} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Menu color={COLORS.text} size={36} strokeWidth={2.5} />
        <Text style={styles.headerTitle}>Leave</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Core Leave Form Fields */}
        <View style={styles.inputPill}>
          <TextInput placeholder="From :" placeholderTextColor={COLORS.text} style={styles.inputText} />
        </View>
        <View style={styles.inputPill}>
          <TextInput placeholder="To :" placeholderTextColor={COLORS.text} style={styles.inputText} />
        </View>
        <View style={styles.inputPill}>
          <TextInput placeholder="Time :" placeholderTextColor={COLORS.text} style={styles.inputText} />
        </View>
        <View style={[styles.inputPill, styles.largeInput]}>
          <TextInput 
            placeholder="Reason :" 
            placeholderTextColor={COLORS.text} 
            style={styles.inputText} 
            multiline 
            textAlignVertical="top" // Essential for multiline text positioning in CLI
          />
        </View>

        {/* Types of Leave Accordion */}
        <View style={styles.accordionGroup}>
          <TouchableOpacity 
            onPress={() => toggleSection('type')} 
            style={[styles.dropdownPill, openSection === 'type' && styles.pillOpen]}
            activeOpacity={0.8}
          >
            <Text style={styles.dropdownText}>Types of leave</Text>
            {openSection === 'type' ? <ChevronUp color={COLORS.text} size={28} /> : <ChevronDown color={COLORS.text} size={28} />}
          </TouchableOpacity>
          {openSection === 'type' && (
            <View style={styles.expandedContent}><Text style={styles.contentText}>Select leave category...</Text></View>
          )}
        </View>

        {/* Workload Distribution Accordion */}
        <View style={styles.accordionGroup}>
          <TouchableOpacity 
            onPress={() => toggleSection('workload')} 
            style={[styles.dropdownPill, openSection === 'workload' && styles.pillOpen]}
            activeOpacity={0.8}
          >
            <Text style={styles.dropdownText}>Work load Distribution</Text>
            {openSection === 'workload' ? <ChevronUp color={COLORS.text} size={28} /> : <ChevronDown color={COLORS.text} size={28} />}
          </TouchableOpacity>
          {openSection === 'workload' && (
            <View style={styles.expandedContent}><Text style={styles.contentText}>Assign substitute faculty...</Text></View>
          )}
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.applyButton} onPress={() => setShowSuccess(true)} activeOpacity={0.8}>
          <Text style={styles.buttonText}>Apply</Text>
        </TouchableOpacity>

        {/* Bottom Leave Report */}
        <View style={styles.accordionGroup}>
          <TouchableOpacity 
            onPress={() => toggleSection('report')} 
            style={[styles.dropdownPill, openSection === 'report' && styles.pillOpen]}
            activeOpacity={0.8}
          >
            <Text style={styles.dropdownText}>Leave Report</Text>
            {openSection === 'report' ? <ChevronUp color={COLORS.text} size={28} /> : <ChevronDown color={COLORS.text} size={28} />}
          </TouchableOpacity>
          {openSection === 'report' && (
            <View style={[styles.expandedContent, { backgroundColor: COLORS.darkCard }]} />
          )}
        </View>
      </ScrollView>

      {/* SUCCESS POPUP MODAL */}
      <Modal visible={showSuccess} transparent animationType="fade" onRequestClose={() => setShowSuccess(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Leave request sent successfully</Text>
            <Check color={COLORS.text} size={50} strokeWidth={3} style={styles.checkIcon} />
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowSuccess(false)} activeOpacity={0.8}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
  headerTitle: { fontSize: 26, color: COLORS.text, fontWeight: 'bold' },
  scrollContent: { padding: 20, paddingBottom: 50 },
  inputPill: { 
    backgroundColor: COLORS.pill, 
    padding: 15, 
    borderRadius: 30, 
    elevation: 3,
    marginBottom: 10 
  },
  largeInput: { height: 120 },
  inputText: { fontSize: 18, color: COLORS.text },
  accordionGroup: { marginTop: 5 },
  dropdownPill: { 
    backgroundColor: COLORS.pill, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 15, 
    borderRadius: 25 
  },
  pillOpen: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  dropdownText: { fontSize: 18, color: COLORS.text },
  expandedContent: { 
    backgroundColor: '#F0F4F8', 
    padding: 20, 
    borderBottomLeftRadius: 25, 
    borderBottomRightRadius: 25, 
    marginTop: -1 
  },
  contentText: { color: COLORS.text },
  applyButton: { 
    backgroundColor: COLORS.pill, 
    padding: 18, 
    borderRadius: 30, 
    alignItems: 'center', 
    marginTop: 10, 
    elevation: 3 
  },
  buttonText: { fontSize: 22, color: COLORS.text, fontWeight: 'bold' },
  modalOverlay: { 
    flex: 1, 
    backgroundColor: COLORS.overlay, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalCard: { 
    width: '80%', 
    backgroundColor: COLORS.modalCard, 
    borderRadius: 30, 
    padding: 25, 
    alignItems: 'center',
    elevation: 10
  },
  modalTitle: { 
    fontSize: 22, 
    color: COLORS.text, 
    textAlign: 'center', 
    marginBottom: 20,
    fontWeight: '600'
  },
  checkIcon: { marginBottom: 25 },
  closeButton: { 
    backgroundColor: COLORS.pill, 
    width: '100%', 
    padding: 15, 
    borderRadius: 25, 
    alignItems: 'center' 
  },
  closeButtonText: { fontSize: 20, color: COLORS.text, fontWeight: 'bold' }
});