import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Document, Job } from '../types';
import { formatCurrency } from './utils';

export const generateDocumentPDF = (doc: Document, job?: Job) => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  
  // Colors
  const primaryColor = [37, 99, 235]; // blue-600
  const secondaryColor = [71, 85, 105]; // slate-600
  const lightGray = [248, 250, 252]; // slate-50
  
  // Header - Company Info
  pdf.setFontSize(22);
  pdf.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  pdf.text('PROPERTY PALS', 20, 20);
  pdf.setFontSize(10);
  pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  pdf.text('CONSTRUCTION MANAGEMENT', 20, 26);
  
  pdf.setFontSize(9);
  pdf.text(`Reg No: ${doc.companyRegNumber || 'K2026273463'}`, 20, 32);
  
  // Document Type & Number
  pdf.setFontSize(20);
  pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  const typeLabel = doc.type.toUpperCase();
  const typeWidth = pdf.getStringUnitWidth(typeLabel) * pdf.getFontSize() / pdf.internal.scaleFactor;
  pdf.text(typeLabel, pageWidth - typeWidth - 20, 20);
  
  pdf.setFontSize(10);
  pdf.text(`Date: ${doc.date}`, pageWidth - 20, 26, { align: 'right' });
  if (doc.dueDate) {
    pdf.text(`Due Date: ${doc.dueDate}`, pageWidth - 20, 32, { align: 'right' });
  }
  pdf.text(`Ref: ${job?.jobId || 'N/A'}`, pageWidth - 20, 38, { align: 'right' });

  // Divider
  pdf.setDrawColor(226, 232, 240);
  pdf.line(20, 45, pageWidth - 20, 45);
  
  // Client Info
  pdf.setFontSize(10);
  pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  pdf.setFont('helvetica', 'bold');
  pdf.text('BILL TO:', 20, 55);
  
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(0, 0, 0);
  pdf.text(doc.clientName || 'Valued Client', 20, 61);
  if (doc.clientEmail) pdf.text(doc.clientEmail, 20, 67);
  if (doc.clientAddress) {
    const splitAddress = pdf.splitTextToSize(doc.clientAddress, 80);
    pdf.text(splitAddress, 20, 73);
  }
  
  // Job Details
  pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  pdf.setFont('helvetica', 'bold');
  pdf.text('PROJECT:', pageWidth / 2 + 10, 55);
  
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(0, 0, 0);
  pdf.text(job?.name || 'Construction Project', pageWidth / 2 + 10, 61);
  if (job?.location) pdf.text(job.location, pageWidth / 2 + 10, 67);

  // Table
  const tableData = (doc.items || []).map(item => [
    item.description,
    item.serviceType || 'General',
    item.quantity.toString(),
    formatCurrency(item.unitPrice),
    formatCurrency(item.total)
  ]);

  autoTable(pdf, {
    startY: 90,
    head: [['Description', 'Service', 'Qty', 'Rate', 'Total']],
    body: tableData,
    headStyles: { 
      fillColor: primaryColor as [number, number, number],
      textColor: [255, 255, 255],
      fontSize: 10,
      fontStyle: 'bold'
    },
    bodyStyles: {
      fontSize: 9,
      textColor: [0, 0, 0]
    },
    alternateRowStyles: {
      fillColor: lightGray as [number, number, number]
    },
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { cellWidth: 30 },
      2: { cellWidth: 15, halign: 'center' },
      3: { cellWidth: 30, halign: 'right' },
      4: { cellWidth: 30, halign: 'right' }
    },
    margin: { left: 20, right: 20 }
  });

  // Totals
  const finalY = (pdf as any).lastAutoTable.cursor.y + 10;
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('TOTAL AMOUNT:', pageWidth - 80, finalY);
  pdf.text(formatCurrency(doc.totalAmount), pageWidth - 20, finalY, { align: 'right' });
  
  // Notes
  if (doc.notes) {
    pdf.setFontSize(10);
    pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    pdf.text('NOTES & TERMS:', 20, finalY + 20);
    pdf.setFontSize(9);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont('helvetica', 'normal');
    const splitNotes = pdf.splitTextToSize(doc.notes, pageWidth - 40);
    pdf.text(splitNotes, 20, finalY + 26);
  }
  
  // Footer
  const footerY = pdf.internal.pageSize.getHeight() - 20;
  pdf.setFontSize(8);
  pdf.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  pdf.setDrawColor(226, 232, 240);
  pdf.line(20, footerY - 5, pageWidth - 20, footerY - 5);
  pdf.text('Thank you for your business!', pageWidth / 2, footerY, { align: 'center' });
  pdf.text('Property Pals Construction Management System | All quotes valid for 30 days', pageWidth / 2, footerY + 5, { align: 'center' });

  // Save the PDF
  const fileName = `${doc.type}_${doc.clientName?.replace(/\s+/g, '_')}_${doc.date}.pdf`;
  pdf.save(fileName);
};