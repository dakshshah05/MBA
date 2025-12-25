/* eslint-disable jsx-a11y/alt-text */
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  section: {
    margin: 10,
    padding: 10,
  },
  text: {
    fontSize: 12,
    marginBottom: 10,
    lineHeight: 1.5,
  },
  bold: {
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 10,
    color: 'grey',
  },
})

export const AdmissionLetterPDF = ({ studentName, branch, date, studentId }: { studentName: string, branch: string, date: string, studentId: string }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text>MBA ADMISSION PORTAL</Text>
        <Text style={{ fontSize: 14, marginTop: 5 }}>PROVISIONAL ADMISSION LETTER</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.text}>Date: {date}</Text>
        <Text style={styles.text}>To,</Text>
        <Text style={styles.text}>{studentName}</Text>
        <Text style={styles.text}>Ref ID: {studentId}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.text}>Dear {studentName},</Text>
        <Text style={styles.text}>
          We are pleased to inform you that you have been provisionally admitted to the 
          Two-Year Full-Time MBA Program for the academic session 2025-27 in the 
          stream of {branch}.
        </Text>
        <Text style={styles.text}>
          Please complete your fee payment and document verification within 7 days 
          of receiving this letter to confirm your seat.
        </Text>
      </View>

      <View style={{ marginTop: 50, marginLeft: 20 }}>
          <Text style={styles.text}>Sincerely,</Text>
          <Text style={[styles.text, { marginTop: 30 }]}>__________________________</Text>
          <Text style={styles.text}>Admissions Office</Text>
      </View>

      <Text style={styles.footer}>
        This is a computer-generated document and does not require a physical signature.
      </Text>
    </Page>
  </Document>
)
