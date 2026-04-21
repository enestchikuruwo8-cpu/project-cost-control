import { Job, Client, Worker, Material, WorkerPayment, Document } from '../types';

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', name: 'John Doe', phone: '012-345-6789', email: 'john@example.com', address: '123 Main St' },
  { id: 'c2', name: 'Jane Smith', phone: '098-765-4321', email: 'jane@example.com', address: '456 Oak Ave' },
];

export const MOCK_JOBS: Job[] = [
  { id: 'j1', jobId: 'JOB-001', clientId: 'c1', name: '3 Room House Build', location: 'Downtown', status: 'In Progress', startDate: '2024-03-01', endDate: '2024-06-01', budget: 50000 },
  { id: 'j2', jobId: 'JOB-002', clientId: 'c2', name: 'Kitchen Remodel', location: 'Suburbia', status: 'Planning', startDate: '2024-04-15', endDate: '2024-05-15', budget: 15000 },
  { id: 'j3', jobId: 'JOB-003', clientId: 'c1', name: 'Garage Extension', location: 'Downtown', status: 'Completed', startDate: '2024-01-10', endDate: '2024-02-20', budget: 8000 },
];

export const MOCK_WORKERS: Worker[] = [
  { id: 'w1', name: 'Mike Brewer', phone: '555-0101', role: 'Builder', rate: 150, serviceType: 'Brick Laying/Building' },
  { id: 'w2', name: 'Sarah Painter', phone: '555-0102', role: 'Painter', rate: 120, serviceType: 'Painting' },
  { id: 'w3', name: 'David Plumb', phone: '555-0103', role: 'Plumber', rate: 180, serviceType: 'Plumbing' },
  { id: 'w4', name: 'James Green', phone: '555-0104', role: 'Landscaper', rate: 140, serviceType: 'Landscaping' },
  { id: 'w5', name: 'Anna Clean', phone: '555-0105', role: 'Cleaner', rate: 100, serviceType: 'Cleaning' },
  { id: 'w6', name: 'Tom Tiler', phone: '555-0106', role: 'Tiler', rate: 160, serviceType: 'Tiling' },
  { id: 'w7', name: 'Chris Carpenter', phone: '555-0107', role: 'Carpenter', rate: 170, serviceType: 'Carpentry' },
  { id: 'w8', name: 'Elena Electric', phone: '555-0108', role: 'Electrician', rate: 200, serviceType: 'Electrical' },
  { id: 'w9', name: 'Sam Solar', phone: '555-0109', role: 'Solar Tech', rate: 250, serviceType: 'Solar Installation' },
];

export const MOCK_MATERIALS: Material[] = [
  { id: 'm1', jobId: 'j1', name: 'Cement', quantity: 100, costPerUnit: 15, totalCost: 1500, supplier: 'BuildMart', datePurchased: '2024-03-05' },
  { id: 'm2', jobId: 'j1', name: 'Bricks', quantity: 5000, costPerUnit: 0.5, totalCost: 2500, supplier: 'BrickCo', datePurchased: '2024-03-10' },
  { id: 'm3', jobId: 'j2', name: 'Kitchen Tiles', quantity: 50, costPerUnit: 20, totalCost: 1000, supplier: 'TileWorld', datePurchased: '2024-04-20' },
];

export const MOCK_PAYMENTS: WorkerPayment[] = [
  { id: 'p1', workerId: 'w1', jobId: 'j1', daysWorked: 10, totalPay: 1500, status: 'Paid', date: '2024-03-15', serviceType: 'Brick Laying/Building' },
  { id: 'p2', workerId: 'w2', jobId: 'j1', daysWorked: 5, totalPay: 600, status: 'Pending', date: '2024-03-20', serviceType: 'Painting' },
  { id: 'p3', workerId: 'w4', jobId: 'j2', daysWorked: 3, totalPay: 420, status: 'Paid', date: '2024-04-25', serviceType: 'Landscaping' },
  { id: 'p4', workerId: 'w6', jobId: 'j2', daysWorked: 4, totalPay: 640, status: 'Paid', date: '2024-04-26', serviceType: 'Tiling' },
  { id: 'p5', workerId: 'w9', jobId: 'j1', daysWorked: 2, totalPay: 500, status: 'Pending', date: '2024-05-01', serviceType: 'Solar Installation' },
];

export const MOCK_DOCUMENTS: Document[] = [
  { 
    id: 'd1', 
    jobId: 'j1', 
    type: 'Quote', 
    totalAmount: 50000, 
    status: 'Accepted', 
    date: '2024-02-25',
    clientName: 'John Doe',
    clientEmail: 'john@example.com',
    companyRegNumber: 'K2026273463',
    items: [
      { id: 'i1', description: 'Foundation work', quantity: 1, unitPrice: 20000, total: 20000, serviceType: 'Brick Laying/Building' },
      { id: 'i2', description: 'Brickwork and Walls', quantity: 1, unitPrice: 30000, total: 30000, serviceType: 'Brick Laying/Building' }
    ]
  },
  { 
    id: 'd2', 
    jobId: 'j1', 
    type: 'Invoice', 
    totalAmount: 15000, 
    status: 'Paid', 
    date: '2024-03-15',
    dueDate: '2024-03-22',
    clientName: 'John Doe',
    clientEmail: 'john@example.com',
    companyRegNumber: 'K2026273463',
    items: [
      { id: 'i3', description: 'Solar Panel Installation', quantity: 1, unitPrice: 15000, total: 15000, serviceType: 'Solar Installation' }
    ]
  },
  { 
    id: 'd3', 
    jobId: 'j2', 
    type: 'Quote', 
    totalAmount: 5000, 
    status: 'Accepted', 
    date: '2024-04-10',
    clientName: 'Jane Smith',
    clientEmail: 'jane@example.com',
    companyRegNumber: 'K2026273463',
    items: [
      { id: 'i4', description: 'Kitchen Tiling', quantity: 1, unitPrice: 3500, total: 3500, serviceType: 'Tiling' },
      { id: 'i5', description: 'Ceiling Repair', quantity: 1, unitPrice: 1500, total: 1500, serviceType: 'Ceiling' }
    ]
  },
];