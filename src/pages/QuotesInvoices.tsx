import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Download, 
  Trash2, 
  Eye,
  Building2,
} from 'lucide-react';
import { usePPCMS } from '../hooks/use-ppcms';
import { formatCurrency } from '../lib/utils';
import { generateDocumentPDF } from '../lib/pdf-utils';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Separator } from '../components/ui/separator';
import { ScrollArea } from '../components/ui/scroll-area';
import { InvoiceItem, DocType, CONSTRUCTION_SERVICES, ConstructionServiceType, Document } from '../types';
import { toast } from 'sonner';

export const QuotesInvoices = () => {
  const { documents, jobs, clients, addDocument } = usePPCMS();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form State
  const [docType, setDocType] = useState<DocType>('Quote');
  const [selectedJobId, setSelectedJobId] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Draft');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([]);
  
  // Pre-fill client details when job changes
  useEffect(() => {
    const job = jobs.find(j => j.id === selectedJobId);
    if (job) {
      const client = clients.find(c => c.id === job.clientId);
      if (client) {
        setClientName(client.name);
        setClientEmail(client.email);
        setClientAddress(client.address);
      }
    }
  }, [selectedJobId, jobs, clients]);

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Math.random().toString(36).substr(2, 9),
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0,
      serviceType: 'General'
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updatedItem.total = Number(updatedItem.quantity) * Number(updatedItem.unitPrice);
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobId) return;

    addDocument({
      jobId: selectedJobId,
      type: docType,
      totalAmount,
      status,
      date,
      dueDate,
      clientName,
      clientEmail,
      clientAddress,
      items,
      notes,
      companyRegNumber: 'K2026273463'
    });

    setIsDialogOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setDocType('Quote');
    setSelectedJobId('');
    setClientName('');
    setClientEmail('');
    setClientAddress('');
    setDate(new Date().toISOString().split('T')[0]);
    setDueDate('');
    setStatus('Draft');
    setNotes('');
    setItems([]);
  };

  const handleDownloadPDF = (doc: Document) => {
    try {
      const job = jobs.find(j => j.id === doc.jobId);
      generateDocumentPDF(doc, job);
      toast.success(`${doc.type} PDF generated successfully`);
    } catch (error) {
      console.error('PDF generation error:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  const filteredDocs = documents.filter(doc => {
    const job = jobs.find(j => j.id === doc.jobId);
    const searchString = `${doc.type} ${doc.status} ${job?.jobId} ${doc.clientName}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Quotes & Invoices</h1>
          <p className="text-slate-500">Generate and manage professional documents for your clients.</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 gap-2">
              <Plus size={16} /> Create Document
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-5xl max-h-[90vh] flex flex-col p-0">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle>Create New Document</DialogTitle>
              <DialogDescription>
                Fill in the details below to generate a professional quote or invoice.
              </DialogDescription>
            </DialogHeader>

            <ScrollArea className="flex-1 p-6">
              <form id="doc-form" onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Document Type & Job */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Document Type</Label>
                      <Select 
                        value={docType} 
                        onValueChange={(v) => setDocType(v as DocType)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Quote">Quote</SelectItem>
                          <SelectItem value="Invoice">Invoice</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Link to Job</Label>
                      <Select 
                        value={selectedJobId} 
                        onValueChange={setSelectedJobId}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a job" />
                        </SelectTrigger>
                        <SelectContent>
                          {jobs.map(job => (
                            <SelectItem key={job.id} value={job.id}>
                              {job.jobId} - {job.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Dates & Status */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Date Issued</Label>
                        <Input 
                          type="date" 
                          value={date} 
                          onChange={(e) => setDate(e.target.value)} 
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Due Date</Label>
                        <Input 
                          type="date" 
                          value={dueDate} 
                          onChange={(e) => setDueDate(e.target.value)} 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Draft">Draft</SelectItem>
                          <SelectItem value="Sent">Sent</SelectItem>
                          <SelectItem value="Paid">Paid</SelectItem>
                          <SelectItem value="Void">Void</SelectItem>
                          <SelectItem value="Accepted">Accepted</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Client Details */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <Building2 size={16} className="text-slate-400" />
                    Client Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Client Name</Label>
                      <Input 
                        placeholder="Full name or Company"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input 
                        type="email"
                        placeholder="client@example.com"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label>Address</Label>
                      <Textarea 
                        placeholder="Physical address"
                        value={clientAddress}
                        onChange={(e) => setClientAddress(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Line Items */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold">Line Items</h3>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={addItem}
                      className="h-8 gap-1"
                    >
                      <Plus size={14} /> Add Item
                    </Button>
                  </div>

                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[35%]">Description</TableHead>
                          <TableHead className="w-[20%]">Service Type</TableHead>
                          <TableHead className="w-[10%]">Qty</TableHead>
                          <TableHead className="w-[15%]">Rate</TableHead>
                          <TableHead className="text-right w-[15%]">Total</TableHead>
                          <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center text-slate-500 py-8">
                              No items added yet. Click "Add Item" to start.
                            </TableCell>
                          </TableRow>
                        ) : (
                          items.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell>
                                <Input 
                                  placeholder="Service description"
                                  value={item.description}
                                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                  required
                                />
                              </TableCell>
                              <TableCell>
                                <Select 
                                  value={item.serviceType} 
                                  onValueChange={(v) => updateItem(item.id, 'serviceType', v as ConstructionServiceType)}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {CONSTRUCTION_SERVICES.map(service => (
                                      <SelectItem key={service} value={service}>{service}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </TableCell>
                              <TableCell>
                                <Input 
                                  type="number"
                                  value={item.quantity}
                                  onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                                />
                              </TableCell>
                              <TableCell>
                                <Input 
                                  type="number"
                                  value={item.unitPrice}
                                  onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                                />
                              </TableCell>
                              <TableCell className="text-right">
                                {formatCurrency(item.total)}
                              </TableCell>
                              <TableCell>
                                <Button 
                                  type="button" 
                                  variant="ghost" 
                                  size="icon"
                                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                  onClick={() => removeItem(item.id)}
                                >
                                  <Trash2 size={14} />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="flex justify-end p-4 bg-slate-50 rounded-lg">
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Grand Total</p>
                      <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalAmount)}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Notes / Terms</Label>
                  <Textarea 
                    placeholder="Payment terms, bank details, etc."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="p-4 border rounded-lg bg-slate-50 text-xs text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-700 uppercase">Property Pals Construction Management System</p>
                  <p>Company Registration: K2026273463</p>
                  <p>All quotes are valid for 30 days. Payments due within 7 days of invoice date.</p>
                </div>
              </form>
            </ScrollArea>

            <DialogFooter className="p-6 border-t">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" form="doc-form" className="bg-blue-600">Create {docType}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>All Documents</CardTitle>
              <CardDescription>A list of all quotes and invoices across all jobs.</CardDescription>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input 
                placeholder="Search documents..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Job</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-12 text-slate-500">
                      No documents found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDocs.map((doc) => {
                    const job = jobs.find(j => j.id === doc.jobId);
                    return (
                      <TableRow key={doc.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <FileText size={16} className={doc.type === 'Invoice' ? 'text-blue-600' : 'text-slate-400'} />
                            <span className="font-medium">{doc.type}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono">
                            {job?.jobId || 'Unknown'}
                          </Badge>
                        </TableCell>
                        <TableCell>{doc.clientName || '-'}</TableCell>
                        <TableCell>{doc.date}</TableCell>
                        <TableCell className="font-semibold">{formatCurrency(doc.totalAmount)}</TableCell>
                        <TableCell>
                          <Badge 
                            className={`${
                              doc.status === 'Paid' || doc.status === 'Accepted' 
                                ? 'bg-green-100 text-green-700 border-green-200' 
                                : doc.status === 'Sent' 
                                  ? 'bg-blue-100 text-blue-700 border-blue-200'
                                  : 'bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            {doc.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Eye size={14} />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-blue-600"
                              onClick={() => handleDownloadPDF(doc)}
                            >
                              <Download size={14} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500">
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase">Total Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(documents.filter(d => d.status === 'Sent').reduce((s, d) => s + d.totalAmount, 0))}</p>
            <p className="text-xs text-slate-400 mt-1">Awaiting client payment/approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase">Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {Math.round((documents.filter(d => d.type === 'Quote' && d.status === 'Accepted').length / 
                (documents.filter(d => d.type === 'Quote').length || 1)) * 100)}%
            </p>
            <p className="text-xs text-slate-400 mt-1">Quotes converted to accepted status</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase">Average Invoice</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatCurrency(Math.round(documents.filter(d => d.type === 'Invoice').reduce((s, d) => s + d.totalAmount, 0) / 
                (documents.filter(d => d.type === 'Invoice').length || 1)))}
            </p>
            <p className="text-xs text-slate-400 mt-1">Based on all invoices issued</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};