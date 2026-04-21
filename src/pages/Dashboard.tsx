import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Briefcase, 
  Users, 
  Clock, 
  CheckCircle2,
  AlertCircle,
  Plus,
  DollarSign
} from 'lucide-react';
import { usePPCMS } from '../hooks/use-ppcms';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
];

export const Dashboard = () => {
  const { jobs, materials, payments, documents } = usePPCMS();

  const activeJobs = jobs.filter(j => j.status !== 'Completed');
  
  const totalRevenue = documents
    .filter(d => d.type === 'Invoice' && d.status === 'Paid')
    .reduce((sum, d) => sum + d.totalAmount, 0);
  
  const totalExpenses = materials.reduce((sum, m) => sum + m.totalCost, 0) + 
                        payments.reduce((sum, p) => sum + p.totalPay, 0);
  
  const profit = totalRevenue - totalExpenses;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, Admin</h1>
          <p className="text-slate-500">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" /> New Job
          </Button>
          <Button variant="outline">Monthly Report</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Active Jobs</p>
                <h3 className="text-2xl font-bold mt-1">{activeJobs.length}</h3>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Briefcase className="text-blue-600" size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-blue-600">
              <TrendingUp size={14} className="mr-1" />
              <span>12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Revenue</p>
                <h3 className="text-2xl font-bold mt-1">R{totalRevenue.toLocaleString()}</h3>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <TrendingUp className="text-green-600" size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-green-600">
              <TrendingUp size={14} className="mr-1" />
              <span>R5.2k this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Expenses</p>
                <h3 className="text-2xl font-bold mt-1">R{totalExpenses.toLocaleString()}</h3>
              </div>
              <div className="p-2 bg-red-50 rounded-lg">
                <TrendingDown className="text-red-600" size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-red-600">
              <AlertCircle size={14} className="mr-1" />
              <span>8% over projected budget</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Net Profit</p>
                <h3 className="text-2xl font-bold mt-1">R{profit.toLocaleString()}</h3>
              </div>
              <div className="p-2 bg-purple-50 rounded-lg">
                <DollarSign className="text-purple-600" size={20} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-purple-600 font-medium">
              <span>{totalRevenue > 0 ? Math.round((profit/totalRevenue)*100) : 0}% margin</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
            <CardDescription>Revenue vs Expenses over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `R${value}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="expenses" stroke="#EF4444" fillOpacity={1} fill="url(#colorExpenses)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Jobs Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {activeJobs.map(job => (
                <div key={job.id} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{job.name}</span>
                    <span className="text-slate-500">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
              ))}
              <Button variant="outline" className="w-full">View All Jobs</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                <AlertCircle className="text-red-600 shrink-0" size={18} />
                <div className="text-xs">
                  <p className="font-bold text-red-900">Budget Overdue</p>
                  <p className="text-red-700">JOB-001 materials exceed budget by R200</p>
                </div>
              </div>
              <div className="flex gap-3 p-3 bg-amber-50 border border-amber-100 rounded-lg">
                <Clock className="text-amber-600 shrink-0" size={18} />
                <div className="text-xs">
                  <p className="font-bold text-amber-900">Timeline Warning</p>
                  <p className="text-amber-700">Garage Extension scheduled to end in 2 days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};