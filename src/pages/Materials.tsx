import React, { useState } from 'react';
import { Package, Search, Plus, Filter, AlertCircle, ShoppingCart } from 'lucide-react';
import { usePPCMS } from '../hooks/use-ppcms';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export const Materials = () => {
  const { materials, jobs } = usePPCMS();
  const [jobFilter, setJobFilter] = useState('all');

  const filteredMaterials = jobFilter === 'all' 
    ? materials 
    : materials.filter(m => m.jobId === jobFilter);

  const totalCost = filteredMaterials.reduce((sum, m) => sum + m.totalCost, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Materials Tracking</h1>
          <p className="text-slate-500">Track inventory, costs, and suppliers across all jobs.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="mr-2 h-4 w-4" /> Log Material Purchase
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Materials Logged</p>
                <p className="text-2xl font-bold">{materials.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-full">
                <ShoppingCart className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Spend</p>
                <p className="text-2xl font-bold">R{materials.reduce((sum, m) => sum + m.totalCost, 0).toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 rounded-full">
                <AlertCircle className="text-amber-600" size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Pending Deliveries</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>Materials Inventory</CardTitle>
              <CardDescription>Filter by project to see specific costs</CardDescription>
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <Select value={jobFilter} onValueChange={setJobFilter}>
                <SelectTrigger className="w-full md:w-64">
                  <SelectValue placeholder="Filter by Job" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Jobs</SelectItem>
                  {jobs.map(job => (
                    <SelectItem key={job.id} value={job.id}>{job.jobId}: {job.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Material</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Unit Price</TableHead>
                <TableHead>Total Cost</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMaterials.map(m => {
                const job = jobs.find(j => j.id === m.jobId);
                return (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">{job?.jobId}</Badge>
                    </TableCell>
                    <TableCell>{m.quantity}</TableCell>
                    <TableCell>R{m.costPerUnit}</TableCell>
                    <TableCell className="font-bold">R{m.totalCost}</TableCell>
                    <TableCell>{m.supplier || 'N/A'}</TableCell>
                    <TableCell>{m.datePurchased}</TableCell>
                  </TableRow>
                );
              })}
              {filteredMaterials.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-slate-500">No materials found for this filter.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          
          <div className="mt-6 p-4 bg-slate-50 rounded-lg flex justify-between items-center">
            <div className="text-sm text-slate-500 font-medium uppercase">Total for selection</div>
            <div className="text-2xl font-bold text-blue-600">R{totalCost.toLocaleString()}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};