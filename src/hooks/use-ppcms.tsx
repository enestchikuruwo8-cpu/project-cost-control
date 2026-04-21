import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Job, Client, Worker, Material, WorkerPayment, Document } from '../types';
import { MOCK_CLIENTS, MOCK_JOBS, MOCK_WORKERS, MOCK_MATERIALS, MOCK_PAYMENTS, MOCK_DOCUMENTS } from '../lib/mock-data';
import { toast } from 'sonner';

interface PPCMSContextType {
  jobs: Job[];
  clients: Client[];
  workers: Worker[];
  materials: Material[];
  payments: WorkerPayment[];
  documents: Document[];
  addJob: (job: Omit<Job, 'id' | 'jobId'>) => void;
  addMaterial: (material: Omit<Material, 'id' | 'totalCost'>) => void;
  addWorker: (worker: Omit<Worker, 'id'>) => void;
  addPayment: (payment: Omit<WorkerPayment, 'id' | 'totalPay'>) => void;
  addDocument: (doc: Omit<Document, 'id'>) => void;
  updateJobStatus: (id: string, status: Job['status']) => void;
  getJobAnalytics: (jobId: string) => {
    revenue: number;
    materialCosts: number;
    laborCosts: number;
    totalExpenses: number;
    profit: number;
    progress: number;
  };
}

const PPCMSContext = createContext<PPCMSContextType | undefined>(undefined);

export const PPCMSProvider = ({ children }: { children: ReactNode }) => {
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [clients] = useState<Client[]>(MOCK_CLIENTS);
  const [workers, setWorkers] = useState<Worker[]>(MOCK_WORKERS);
  const [materials, setMaterials] = useState<Material[]>(MOCK_MATERIALS);
  const [payments, setPayments] = useState<WorkerPayment[]>(MOCK_PAYMENTS);
  const [documents, setDocuments] = useState<Document[]>(MOCK_DOCUMENTS);

  const addJob = (jobData: Omit<Job, 'id' | 'jobId'>) => {
    const newJob: Job = {
      ...jobData,
      id: Math.random().toString(36).substr(2, 9),
      jobId: `JOB-00${jobs.length + 1}`,
    };
    setJobs([...jobs, newJob]);
    toast.success('Job created successfully');
  };

  const addMaterial = (matData: Omit<Material, 'id' | 'totalCost'>) => {
    const totalCost = matData.quantity * matData.costPerUnit;
    const newMat: Material = {
      ...matData,
      id: Math.random().toString(36).substr(2, 9),
      totalCost,
    };
    
    const job = jobs.find(j => j.id === matData.jobId);
    if (job) {
      const currentCosts = materials.filter(m => m.jobId === matData.jobId).reduce((sum, m) => sum + m.totalCost, 0);
      if (currentCosts + totalCost > job.budget) {
        toast.warning(`Budget Exceeded Alert! Job ${job.jobId} materials exceed budget.`);
      }
    }

    setMaterials([...materials, newMat]);
    toast.success('Material added');
  };

  const addWorker = (workerData: Omit<Worker, 'id'>) => {
    const newWorker: Worker = {
      ...workerData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setWorkers([...workers, newWorker]);
    toast.success('Worker added');
  };

  const addPayment = (paymentData: Omit<WorkerPayment, 'id' | 'totalPay'>) => {
    const worker = workers.find(w => w.id === paymentData.workerId);
    if (!worker) return;
    const totalPay = paymentData.daysWorked * worker.rate;
    const newPayment: WorkerPayment = {
      ...paymentData,
      id: Math.random().toString(36).substr(2, 9),
      totalPay,
    };
    setPayments([...payments, newPayment]);
    toast.success(`Payment recorded`);
  };

  const addDocument = (docData: Omit<Document, 'id'>) => {
    const newDoc: Document = {
      ...docData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setDocuments([...documents, newDoc]);
    toast.success(`${docData.type} created successfully`);
  };

  const updateJobStatus = (id: string, status: Job['status']) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, status } : j));
    toast.info(`Job status updated to ${status}`);
  };

  const getJobAnalytics = (jobId: string) => {
    const jobDocs = documents.filter(d => d.jobId === jobId);
    const jobMaterials = materials.filter(m => m.jobId === jobId);
    const jobPayments = payments.filter(p => p.jobId === jobId);

    const revenue = jobDocs.filter(d => d.type === 'Invoice' && d.status === 'Paid').reduce((sum, d) => sum + d.totalAmount, 0);
    const materialCosts = jobMaterials.reduce((sum, m) => sum + m.totalCost, 0);
    const laborCosts = jobPayments.reduce((sum, p) => sum + p.totalPay, 0);
    const totalExpenses = materialCosts + laborCosts;
    const profit = revenue - totalExpenses;

    const job = jobs.find(j => j.id === jobId);
    let progress = 0;
    if (job) {
      if (job.status === 'Completed') progress = 100;
      else if (job.status === 'In Progress') progress = 65;
      else if (job.status === 'Planning') progress = 15;
    }

    return { revenue, materialCosts, laborCosts, totalExpenses, profit, progress };
  };

  return (
    <PPCMSContext.Provider value={{
      jobs, clients, workers, materials, payments, documents,
      addJob, addMaterial, addWorker, addPayment, addDocument, updateJobStatus, getJobAnalytics
    }}>
      {children}
    </PPCMSContext.Provider>
  );
};

export const usePPCMS = () => {
  const context = useContext(PPCMSContext);
  if (!context) throw new Error('usePPCMS must be used within a PPCMSProvider');
  return context;
};