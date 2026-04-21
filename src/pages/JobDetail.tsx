import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User, 
  AlertTriangle,
  Plus
} from 'lucide-react';
import { usePPCMS } from '../hooks/use-ppcms';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Progress } from '../components/ui/progress';

export const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, clients, materials, workers, payments, getJobAnalytics } = usePPCMS();

  const job = jobs.find(j => j.id === id);
  if (!job) return <div>Job not found</div>;

  const client = clients.find(c => c.id === job.clientId);
  const jobMaterials = materials.filter(m => m.jobId === id);
  const jobPayments = payments.filter(p => p.jobId === id);
  
  const analytics = getJobAnalytics(job.id);
  const isOverBudget = analytics.totalExpenses > job.budget;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/jobs')}>
          <ArrowLeft size={20} />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{job.name}</h1>
            <Badge variant="secondary">{job.jobId}</Badge>
            <Badge className={job.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : ''}>{job.status}</Badge>
          </div>
          <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
            <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
            <span className="flex items-center gap-1"><Calendar size={14} /> {job.startDate} to {job.endDate}</span>
            <span className="flex items-center gap-1"><User size={14} /> {client?.name}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Edit Job</Button>
          <Button className="bg-blue-600">Generate Invoice</Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-white border w-full justify-start h-auto p-1 gap-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-slate-100 h-10">Overview</TabsTrigger>
          <TabsTrigger value="materials" className="data-[state=active]:bg-slate-100 h-10">Materials</TabsTrigger>
          <TabsTrigger value="workers" className="data-[state=active]:bg-slate-100 h-10">Workers & Labor</TabsTrigger>
          <TabsTrigger value="payments" className="data-[state=active]:bg-slate-100 h-10">Payments</TabsTrigger>
          <TabsTrigger value="documents" className="data-[state=active]:bg-slate-100 h-10">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-500 uppercase">Financial Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Quote Value</span>
                    <span className="font-bold">R{job.budget.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Total Expenses</span>
                    <span className={`font-bold ${isOverBudget ? 'text-red-600' : 'text-slate-900'}`}>
                      R{analytics.totalExpenses.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm border-t pt-2 mt-2">
                    <span className="font-bold">Estimated Profit</span>
                    <span className="font-bold text-green-600">R{analytics.profit.toLocaleString()}</span>
                  </div>
                </div>
                {isOverBudget && (
                  <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex gap-2">
                    <AlertTriangle className="text-red-600 shrink-0" size={16} />
                    <span className="text-xs text-red-700">Warning: Job is R{ (analytics.totalExpenses - job.budget).toLocaleString() } over budget!</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-500 uppercase">Project Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">{analytics.progress}%</div>
                  <p className="text-xs text-slate-500">Task Completion</p>
                </div>
                <Progress value={analytics.progress} className="h-3" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-slate-50 rounded text-center">
                    <div className="text-lg font-bold">12</div>
                    <div className="text-[10px] text-slate-500 uppercase">Days Left</div>
                  </div>
                  <div className="p-2 bg-slate-50 rounded text-center">
                    <div className="text-lg font-bold">8</div>
                    <div className="text-[10px] text-slate-500 uppercase">Active Tasks</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-500 uppercase">Client Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold">
                    {client?.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{client?.name}</div>
                    <div className="text-xs text-slate-500">{client?.email}</div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Phone:</span>
                    <span>{client?.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Address:</span>
                    <span className="text-right">{client?.address}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">View Client Details</Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Timeline & Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: 'Project Initiation', date: 'Mar 01, 2024', status: 'Completed' },
                  { title: 'Foundation & Framing', date: 'Mar 15, 2024', status: 'Completed' },
                  { title: 'Plumbing & Electrical', date: 'Apr 05, 2024', status: 'In Progress' },
                  { title: 'Interior Finishing', date: 'May 10, 2024', status: 'Pending' },
                ].map((m, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`mt-1 h-3 w-3 rounded-full shrink-0 ${m.status === 'Completed' ? 'bg-green-500' : m.status === 'In Progress' ? 'bg-blue-500' : 'bg-slate-200'}`} />
                    <div className="flex-1 border-b pb-4 last:border-0">
                      <div className="flex justify-between">
                        <span className="font-medium">{m.title}</span>
                        <span className="text-xs text-slate-400">{m.date}</span>
                      </div>
                      <Badge variant="outline" className="mt-1 text-[10px] h-5">{m.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="materials">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Materials Used</CardTitle>
                <CardDescription>Track every purchase for this project</CardDescription>
              </div>
              <Button size="sm" className="bg-blue-600">
                <Plus size={16} className="mr-2" /> Add Material
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Material Name</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Unit Cost</TableHead>
                    <TableHead>Total Cost</TableHead>
                    <TableHead>Purchased On</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobMaterials.map(m => (
                    <TableRow key={m.id}>
                      <TableCell className="font-medium">{m.name}</TableCell>
                      <TableCell>{m.quantity}</TableCell>
                      <TableCell>R{m.costPerUnit}</TableCell>
                      <TableCell className="font-bold">R{m.totalCost}</TableCell>
                      <TableCell>{m.datePurchased}</TableCell>
                    </TableRow>
                  ))}
                  {jobMaterials.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-slate-500">No materials recorded yet.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              <div className="mt-4 flex justify-end">
                <div className="text-right">
                  <p className="text-sm text-slate-500">Total Material Cost</p>
                  <p className="text-xl font-bold text-blue-600">R{analytics.materialCosts.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workers">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Assigned Workers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {workers.map(w => (
                    <div key={w.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold">{w.name.charAt(0)}</div>
                        <div>
                          <div className="font-medium">{w.name}</div>
                          <div className="text-xs text-slate-500 font-medium">
                            <Badge variant="secondary" className="mr-2 text-[10px] h-4">{w.serviceType || 'General'}</Badge>
                            {w.role} \u2022 R{w.rate}/day
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">Active</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Labor Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Worker</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead>Total Pay</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobPayments.map(p => {
                      const w = workers.find(work => work.id === p.workerId);
                      return (
                        <TableRow key={p.id}>
                          <TableCell>{w?.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[10px]">
                              {p.serviceType || w?.serviceType || 'General'}
                            </Badge>
                          </TableCell>
                          <TableCell>{p.daysWorked}</TableCell>
                          <TableCell className="font-bold">R{p.totalPay}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
                <div className="mt-4 flex justify-end">
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Total Labor Cost</p>
                    <p className="text-xl font-bold text-blue-600">R{analytics.laborCosts.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};