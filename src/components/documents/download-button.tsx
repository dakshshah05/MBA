"use client"
import { PDFDownloadLink } from '@react-pdf/renderer'
import { AdmissionLetterPDF } from './admission-letter'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

export function DownloadAdmissionLetter({ studentName, branch, date, studentId }: { studentName: string, branch: string, date: string, studentId: string }) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) return <Button disabled>Loading Document...</Button>

  return (
    <PDFDownloadLink
      document={<AdmissionLetterPDF studentName={studentName} branch={branch} date={date} studentId={studentId} />}
      fileName={`Admission_Letter_${studentName.replace(' ', '_')}.pdf`}
    >
        {/* @ts-ignore */}
      {({ blob, url, loading, error }) => 
        loading ? 'Generating PDF...' : <Button variant="outline">Download Admission Letter</Button>
      }
    </PDFDownloadLink>
  )
}
