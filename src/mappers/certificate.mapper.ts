export type CertificateResponse = {
  id: string;
  certificateCode: string;
  student: string;
  course: string;
  enrollment: string;
  issuedAt: Date;
  pdfUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
};
