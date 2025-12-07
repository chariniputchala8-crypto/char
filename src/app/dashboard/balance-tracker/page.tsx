
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Brain, Coffee, Dumbbell, Gamepad2, Plus, Trash2, PieChart as PieChartIcon, Clock } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const activityTypes = [
  { value: 'study', label: 'Studying', icon: <Brain className="h-4 w-4" />, color: 'hsl(var(--primary))' },
  { value: 'exercise', label: 'Exercise', icon: <Dumbbell className="h-4 w-4" />, color: 'hsl(var(--accent))' },
  { value: 'leisure', label: 'Leisure', icon: <Gamepad2 className="h-4 w-4" />, color: 'hsl(var(--chart-4))' },
  { value: 'relax', label: 'Relaxing', icon: <Coffee className="h-4 w-4" />, color: 'hsl(var(--chart-2))' },
];

const initialActivities = [
  { name: 'Data Structures', type: 'study', hours: 3 },
  { name: 'Gym Session', type: 'exercise', hours: 1.5 },
  { name: 'Gaming with friends', type: 'leisure', hours: 2 },
  { name: 'Reading a book', type: 'relax', hours: 1 },
];

export default function BalanceTrackerPage() {
  const [activities, setActivities] = useState(initialActivities);
  const [activityName, setActivityName] = useState('');
  const [activityType, setActivityType] = useState('study');
  const [activityHours, setActivityHours] = useState('');

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityName || !activityType || !activityHours || parseFloat(activityHours) <= 0) {
        toast({
            title: "Invalid Input",
            description: "Please fill out all fields with valid values.",
            variant: "destructive"
        })
      return;
    }
    setActivities([
      ...activities,
      { name: activityName, type: activityType, hours: parseFloat(activityHours) },
    ]);
    setActivityName('');
    setActivityType('study');
    setActivityHours('');
    toast({
        title: "Activity Added!",
        description: `Logged ${activityHours} hours for ${activityName}.`
    })
  };

  const handleDeleteActivity = (index: number) => {
    const activityToDelete = activities[index];
    const newActivities = activities.filter((_, i) => i !== index);
    setActivities(newActivities);
     toast({
        title: "Activity Removed",
        description: `Removed "${activityToDelete.name}".`,
        variant: "destructive"
    })
  };
  
  const chartData = activityTypes.map(type => {
      const totalHours = activities
        .filter(act => act.type === type.value)
        .reduce((sum, act) => sum + act.hours, 0);
      return { name: type.label, value: totalHours, color: type.color };
    }).filter(item => item.value > 0);
    
  const totalHoursLogged = activities.reduce((sum, act) => sum + act.hours, 0);

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Balance Overview</CardTitle>
            <CardDescription>A visual breakdown of your activities for today.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
             {activities.length > 0 && chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie 
                            data={chartData} 
                            dataKey="value" 
                            nameKey="name" 
                            cx="50%" 
                            cy="50%" 
                            outerRadius={120} 
                            labelLine={false} 
                            label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                if (percent === 0) return null;
                                const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                                const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                                const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                                return (
                                <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                                    {`${(percent * 100).toFixed(0)}%`}
                                </text>
                                );
                            }}
                        >
                            {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `${value.toFixed(1)} hours`} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
             ) : (
                <div className="flex flex-col items-center justify-center h-full text-center border-2 border-dashed rounded-lg">
                    <PieChartIcon className="h-24 w-24 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">Log your first activity to see your balance chart.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-6">
          <Card>
              <CardHeader>
                  <CardTitle>Log Your Activities</CardTitle>
                  <CardDescription>Add activities to track your balance.</CardDescription>
              </CardHeader>
              <CardContent>
                  <form onSubmit={handleAddActivity} className="space-y-4">
                      <div className="space-y-2">
                          <Label htmlFor="activity-name">Activity Name</Label>
                          <Input id="activity-name" placeholder="e.g., Project Work" value={activityName} onChange={e => setActivityName(e.target.value)} />
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="activity-type">Category</Label>
                           <Select value={activityType} onValueChange={setActivityType}>
                                <SelectTrigger id="activity-type">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {activityTypes.map(type => (
                                        <SelectItem key={type.value} value={type.value}>
                                            <div className="flex items-center gap-2">
                                                {type.icon}
                                                {type.label}
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                      </div>
                      <div className="space-y-2">
                          <Label htmlFor="activity-hours">Hours Spent</Label>                          
                          <Input id="activity-hours" type="number" placeholder="e.g., 2.5" value={activityHours} onChange={e => setActivityHours(e.target.value)} min="0.1" step="0.1" />
                      </div>
                      <Button type="submit" className="w-full">
                          <Plus className="mr-2 h-4 w-4" /> Add Activity
                      </Button>
                  </form>
              </CardContent>
          </Card>

          <Card>
              <CardHeader className="pb-2">
                  <CardTitle>Today's Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-60 overflow-y-auto px-6 pb-4">
                  {activities.length > 0 ? activities.map((act, index) => {
                      const typeInfo = activityTypes.find(t => t.value === act.type);
                      if (!typeInfo) return null;
                      return (
                          <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                              <div className="flex items-center gap-3">
                                <span style={{ color: typeInfo.color }}>
                                    {typeInfo.icon}
                                </span>
                                <div>
                                    <p className="font-medium text-sm">{act.name}</p>
                                    <p className="text-xs text-muted-foreground">{act.hours} hours</p>
                                </div>
                              </div>
                              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDeleteActivity(index)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                          </div>
                      );
                  }) : <p className="text-sm text-center text-muted-foreground py-4">No activities logged yet.</p>}
              </CardContent>
                <CardFooter className="pt-2">
                     <div className="flex items-center w-full text-sm font-medium text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        Total Hours Logged: 
                        <span className="ml-auto font-bold text-foreground">{totalHoursLogged.toFixed(1)}</span>
                     </div>
                </CardFooter>
          </Card>
      </div>

    </div>
  );
}
