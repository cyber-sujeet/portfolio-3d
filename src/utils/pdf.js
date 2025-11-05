
import { jsPDF } from 'jspdf'

export function exportCaseStudyPDF(caseData){
  const doc = new jsPDF()
  const margin = 14
  doc.setFont('helvetica','bold')
  doc.setFontSize(18)
  doc.text(caseData.title, margin, 20)

  doc.setFontSize(12)
  doc.setFont('helvetica','normal')
  doc.text(`Tags: ${caseData.tags.join(', ')}`, margin, 30)
  doc.text(`Summary: ${caseData.summary}`, margin, 40)

  let y = 50
  doc.setFont('helvetica','bold'); doc.text('Highlights', margin, y); y+=6
  doc.setFont('helvetica','normal')
  caseData.bullets.forEach(b=>{ doc.text(`• ${b}`, margin, y); y+=6 })

  y += 4
  doc.setFont('helvetica','bold'); doc.text('Metrics', margin, y); y+=6
  doc.setFont('helvetica','normal')
  caseData.metrics.forEach(m=>{ doc.text(`• ${m}`, margin, y); y+=6 })

  y += 8
  doc.setFont('helvetica','bold'); doc.text('Links', margin, y); y+=6
  doc.setFont('helvetica','normal')
  if(caseData.link) doc.text(`${caseData.link}`, margin, y)

  doc.save(`${caseData.id}-case-study.pdf`)
}
