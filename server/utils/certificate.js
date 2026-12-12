const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const generateCertificatePDF = ({ studentName, eventTitle, eventDate, certificateNumber }) => {
  return new Promise((resolve, reject) => {
    const certDir = path.join(__dirname, '..', 'uploads', 'certificates');
    if (!fs.existsSync(certDir)) {
      fs.mkdirSync(certDir, { recursive: true });
    }

    const fileName = `${certificateNumber}.pdf`;
    const filePath = path.join(certDir, fileName);
    const relativePath = `/uploads/certificates/${fileName}`;

    const doc = new PDFDocument({
      layout: 'landscape',
      size: 'A4',
      margin: 50,
    });

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Outer border
    doc
      .rect(25, 25, doc.page.width - 50, doc.page.height - 50)
      .lineWidth(4)
      .stroke('#1e3a8a');

    doc
      .rect(35, 35, doc.page.width - 70, doc.page.height - 70)
      .lineWidth(1.5)
      .stroke('#93c5fd');

    doc.moveDown(2);
    doc
      .font('Helvetica-Bold')
      .fontSize(14)
      .fillColor('#1e40af')
      .text('COLLEGE EVENT MANAGEMENT SYSTEM', { align: 'center' });

    doc.moveDown(1);
    doc
      .font('Helvetica-Bold')
      .fontSize(36)
      .fillColor('#0f172a')
      .text('CERTIFICATE OF PARTICIPATION', { align: 'center' });

    doc.moveDown(1.5);
    doc
      .font('Helvetica')
      .fontSize(16)
      .fillColor('#475569')
      .text('This is proudly presented to', { align: 'center' });

    doc.moveDown(0.8);
    doc
      .font('Helvetica-Bold')
      .fontSize(28)
      .fillColor('#1e3a8a')
      .text(studentName, { align: 'center' });

    doc.moveDown(0.8);
    doc
      .font('Helvetica')
      .fontSize(16)
      .fillColor('#475569')
      .text('for actively participating in', { align: 'center' });

    doc.moveDown(0.6);
    doc
      .font('Helvetica-Bold')
      .fontSize(22)
      .fillColor('#0f172a')
      .text(eventTitle, { align: 'center' });

    doc.moveDown(0.6);
    doc
      .font('Helvetica')
      .fontSize(14)
      .fillColor('#64748b')
      .text(`Held on ${new Date(eventDate).toDateString()}`, { align: 'center' });

    doc.moveDown(3);
    doc
      .font('Helvetica')
      .fontSize(11)
      .fillColor('#64748b')
      .text(`Certificate ID: ${certificateNumber}`, 70, doc.page.height - 90, {
        align: 'left',
      });

    doc
      .font('Helvetica-Bold')
      .fontSize(12)
      .fillColor('#0f172a')
      .text('Authorized Signatory', doc.page.width - 230, doc.page.height - 90, {
        width: 160,
        align: 'center',
      });

    doc.end();

    stream.on('finish', () => resolve({ filePath, relativePath }));
    stream.on('error', reject);
  });
};

module.exports = { generateCertificatePDF };
