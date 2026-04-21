export type JobStatus = 'Planning' | 'In Progress' | 'On Hold' | 'Completed';
export type DocType = 'Quote' | 'Invoice' | 'Receipt';
export type PaymentStatus = 'Paid' | 'Pending';

export const CONSTRUCTION_SERVICES = [
  'Painting',
  'Tiling',
  'Carpentry',
  'Electrical',
  'Ceiling',
  'Bathroom Remodeling',
  'Solar Installation',
  'Paving',
  'Plumbing',
  'Brick Laying/Building',
  'Rubble Removal',
  'Landscaping',
  'Cleaning',
  'Renovation',
  'General',
  'Other'
] as const;

export type ConstructionServiceType = typeof CONSTRUCTION_SERVICES[number];

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface Job {
  id: string;
  jobId: string; // e.g. JOB-001
  clientId: string;
  name: string;
  location: string;
  status: JobStatus;
  startDate: string;
  endDate: string;
  budget: number;
}

export interface Material {
  id: string;
  jobId: string;
  name: string;
  quantity: number;
  costPerUnit: number;
  totalCost: number;
  supplier?: string;
  datePurchased: string;
}

export interface Worker {
  id: string;
  name: string;
  phone: string;
  role: string;
  rate: number;
  serviceType?: ConstructionServiceType;
}

export interface WorkerPayment {
  id: string;
  workerId: string;
  jobId: string;
  daysWorked: number;
  totalPay: number;
  status: PaymentStatus;
  date: string;
  serviceType?: ConstructionServiceType;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  serviceType?: ConstructionServiceType;
}

export interface Document {
  id: string;
  jobId: string;
  type: DocType;
  totalAmount: number;
  status: string;
  date: string;
  dueDate?: string;
  fileUrl?: string;
  clientName?: string;
  clientEmail?: string;
  clientAddress?: string;
  items?: InvoiceItem[];
  notes?: string;
  companyRegNumber?: string;
}