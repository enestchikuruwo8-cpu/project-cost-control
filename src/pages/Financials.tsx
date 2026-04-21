import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieChartIcon,
  Download,
  Calendar
} from 'lucide-react';
import { usePPCMS } from '../hooks/use-ppcms';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Cell, 
  Pie,
  Legend
} from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

export const Financials = () => {
  const { documents, materials, payments, jobs } = usePPCMS();

  const revenue = documents
    .filter(d => d.type === 'Invoice' && d.status === 'Paid')
    .reduce((sum, d) => sum + d.totalAmount, 0);
  
  const matCosts = materials.reduce((sum, m) => sum + m.totalCost, 0);
  const laborCosts = payments.reduce((sum, p) => sum + p.totalPay, 0);
  const totalExpenses = matCosts + laborCosts;
  const profit = revenue - totalExpenses;

  const pieData = [
    { name: 'Materials', value: matCosts, color: '#2563EB' },
    { name: 'Labor', value: laborCosts, color: '#8B5CF6' },
    { name: 'Other', value: 0, color: '#64748B' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Financial Reports</h1>
          <p className="text-slate-500">Overview of revenue, expenses, and net profit.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar size={16} /> Last 30 Days
          </Button>
          <Button className="bg-blue-600 gap-2">
            <Download size={16} /> Export PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-blue-600 text-white">
          <CardContent className="pt-6">
            <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">Total Revenue</p>
            <div className="flex items-end gap-2 mt-1">
              <h3 className="text-3xl font-bold">R{revenue.toLocaleString()}</h3>
              <span className="text-blue-100 text-xs mb-1.5">+15.2%</span>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900 text-white">
          <CardContent className="pt-6">
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Expenses</p>
            <div className="flex items-end gap-2 mt-1">
              <h3 className="text-3xl font-bold">R{totalExpenses.toLocaleString()}</h3>
              <span className="text-red-400 text-xs mb-1.5">+4.1%</span>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-2 border-green-500">
          <CardContent className="pt-6">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Net Profit</p>
            <div className="flex items-end gap-2 mt-1">
              <h3 className="text-3xl font-bold text-green-600">R{profit.toLocaleString()}</h3>
              <span className="text-green-600 text-xs mb-1.5">+22.5%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Expense Distribution</CardTitle>
            <CardDescription>Breakdown of material vs labor costs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job Profitability</CardTitle>
            <CardDescription>Revenue and profit breakdown per job</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job ID</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Expense</TableHead>
                  <TableHead className="text-right">Profit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map(job => {
                  const jobDocs = documents.filter(d => d.jobId === job.id);
                  const rev = jobDocs.filter(d => d.type === 'Invoice' && d.status === 'Paid').reduce((sum, d) => sum + d.totalAmount, 0);
                  const mat = materials.filter(m => m.jobId === job.id).reduce((sum, m) => sum + m.totalCost, 0);
                  const labor = payments.filter(p => p.jobId === job.id).reduce((sum, p) => sum + p.totalPay, 0);
                  const exp = mat + labor;
                  const prof = rev - exp;
                  
                  return (
                    <TableRow key={job.id}>
                      <TableCell className="font-medium">{job.jobId}</TableCell>
                      <TableCell>R{rev.toLocaleString()}</TableCell>
                      <TableCell>R{exp.toLocaleString()}</TableCell>
                      <TableCell className={`text-right font-bold ${prof >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        R{prof.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};