import React, { useState } from 'react';
import { Plus, Search, Phone, Mail, UserPlus, CreditCard } from 'lucide-react';
import { usePPCMS } from '../hooks/use-ppcms';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export const Workers = () => {
  const { workers, payments, jobs } = usePPCMS();
  const [search, setSearch] = useState('');

  const filteredWorkers = workers.filter(w => 
    w.name.toLowerCase().includes(search.toLowerCase()) || 
    w.role.toLowerCase().includes(search.toLowerCase()) ||
    w.serviceType?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Worker Management</h1>
          <p className="text-slate-500">Manage your crew, track roles, and handle payments.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <CreditCard className="mr-2 h-4 w-4" /> Payroll Report
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <UserPlus className="mr-2 h-4 w-4" /> Add Worker
          </Button>
        </div>
      </div>

      <Tabs defaultValue="crew" className="space-y-6">
        <TabsList>
          <TabsTrigger value="crew">Crew Directory</TabsTrigger>
          <TabsTrigger value="payments">Payment History</TabsTrigger>
        </TabsList>

        <TabsContent value="crew" className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <CardTitle>Team Members</CardTitle>
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input 
                    placeholder="Search workers..." 
                    className="pl-10"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Worker</TableHead>
                    <TableHead>Service / Role</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Daily Rate</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWorkers.map(worker => (
                    <TableRow key={worker.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">{worker.name.charAt(0)}</div>
                          <span className="font-medium">{worker.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <Badge variant="outline" className="w-fit text-[10px] mb-1 border-blue-200 bg-blue-50 text-blue-700">
                            {worker.serviceType || 'General'}
                          </Badge>
                          <span className="text-sm text-slate-600">{worker.role}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3 text-slate-500">
                          <Phone size={14} className="cursor-pointer hover:text-blue-600" />
                          <Mail size={14} className="cursor-pointer hover:text-blue-600" />
                          <span className="text-xs">{worker.phone}</span>
                        </div>
                      </TableCell>
                      <TableCell>R{worker.rate}/day</TableCell>
                      <TableCell>
                        <Badge className="bg-green-50 text-green-700 border-green-200">Available</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Wage Payments</CardTitle>
              <CardDescription>Auto-calculated based on days worked and rates.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Worker</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Job</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Total Pay</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map(payment => {
                    const worker = workers.find(w => w.id === payment.workerId);
                    const job = jobs.find(j => j.id === payment.jobId);
                    return (
                      <TableRow key={payment.id}>
                        <TableCell>{payment.date}</TableCell>
                        <TableCell className="font-medium">{worker?.name}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-normal text-[10px]">
                            {payment.serviceType || worker?.serviceType || 'General'}
                          </Badge>
                        </TableCell>
                        <TableCell>{job?.name}</TableCell>
                        <TableCell>{payment.daysWorked}</TableCell>
                        <TableCell className="font-bold">R{payment.totalPay}</TableCell>
                        <TableCell>
                          <Badge variant={payment.status === 'Paid' ? 'default' : 'outline'} className={payment.status === 'Paid' ? 'bg-green-600' : 'text-amber-600 border-amber-600'}>
                            {payment.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};