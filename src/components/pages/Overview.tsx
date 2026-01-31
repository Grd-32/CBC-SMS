import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/store';
import { DatabaseStatus } from '@/components/features/DatabaseStatus';
import { 
  Users, 
  BookOpen, 
  CreditCard, 
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Bus,
  GraduationCap,
  Target,
  FileText,
  BarChart3,
  PieChart,
  LineChart as LineChartIcon
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from 'recharts';

export function Overview() {
  const { user, tenant } = useAuth();

  // Chart data
  const attendanceData = [
    { month: 'Jan', attendance: 96.5, target: 95 },
    { month: 'Feb', attendance: 97.2, target: 95 },
    { month: 'Mar', attendance: 98.5, target: 95 },
    { month: 'Apr', attendance: 97.8, target: 95 },
    { month: 'May', attendance: 98.2, target: 95 },
    { month: 'Jun', attendance: 96.9, target: 95 },
  ];

  const gradeDistribution = [
    { name: 'A (90-100)', value: 45, color: '#8ecae6' },
    { name: 'B (80-89)', value: 85, color: '#219ebc' },
    { name: 'C (70-79)', value: 78, color: '#023047' },
    { name: 'D (60-69)', value: 28, color: '#ffb703' },
    { name: 'E (<60)', value: 9, color: '#fb8500' },
  ];

  const feeCollectionData = [
    { week: 'Wk 1', collected: 420000, pending: 80000 },
    { week: 'Wk 2', collected: 520000, pending: 65000 },
    { week: 'Wk 3', collected: 480000, pending: 120000 },
    { week: 'Wk 4', collected: 550000, pending: 50000 },
    { week: 'Wk 5', collected: 430000, pending: 120000 },
  ];

  const classPerformance = [
    { class: 'Grade 1A', average: 78, target: 75 },
    { class: 'Grade 1B', average: 82, target: 75 },
    { class: 'Grade 2A', average: 76, target: 75 },
    { class: 'Grade 2B', average: 79, target: 75 },
    { class: 'Grade 3A', average: 85, target: 75 },
    { class: 'Grade 3B', average: 81, target: 75 },
  ];

  const stats = [
    {
      title: "Total Students",
      value: "245",
      change: "+12",
      changeType: "positive" as const,
      icon: Users,
      gradientFrom: "from-sky-blue-light/20",
      gradientTo: "to-blue-green/20",
      iconColor: "text-blue-green",
      borderColor: "border-blue-green/30"
    },
    {
      title: "CBC Assessments",
      value: "89%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: BookOpen,
      gradientFrom: "from-sky-blue-light/20",
      gradientTo: "to-blue-green/20",
      iconColor: "text-sky-blue-light",
      borderColor: "border-sky-blue-light/30"
    },
    {
      title: "Fee Collection",
      value: "KES 2.4M",
      change: "+15%",
      changeType: "positive" as const,
      icon: CreditCard,
      gradientFrom: "from-amber-flame/20",
      gradientTo: "to-princeton-orange/20",
      iconColor: "text-amber-flame",
      borderColor: "border-amber-flame/30"
    },
    {
      title: "Attendance Rate",
      value: "98.5%",
      change: "-0.3%",
      changeType: "negative" as const,
      icon: Calendar,
      gradientFrom: "from-amber-flame/20",
      gradientTo: "to-princeton-orange/20",
      iconColor: "text-princeton-orange",
      borderColor: "border-princeton-orange/30"
    }
  ];

  const recentActivity = [
    { type: "assessment", title: "Grade 3A Mathematics SBA completed", time: "2 hours ago", status: "success" },
    { type: "payment", title: "KES 15,000 fee payment received", time: "4 hours ago", status: "success" },
    { type: "attendance", title: "Morning attendance marked for all classes", time: "6 hours ago", status: "success" },
    { type: "alert", title: "3 students absent without notice", time: "8 hours ago", status: "warning" },
  ];

  const quickActions = [
    { label: "Mark Attendance", icon: Calendar, action: "attendance", color: "bg-blue-500" },
    { label: "Create SBA Task", icon: BookOpen, action: "assessment", color: "bg-green-500" },
    { label: "Generate Reports", icon: FileText, action: "reports", color: "bg-purple-500" },
    { label: "Send M-PESA Invoice", icon: CreditCard, action: "finance", color: "bg-orange-500" },
  ];

  const upcomingTasks = [
    { title: "Term 1 Report Cards Due", date: "March 25, 2024", priority: "high" },
    { title: "KNEC SBA Submission", date: "March 30, 2024", priority: "high" },
    { title: "Parent-Teacher Conferences", date: "April 5, 2024", priority: "medium" },
    { title: "Fee Collection Deadline", date: "April 10, 2024", priority: "medium" },
  ];

  return (
    <div className="space-y-6">
      {/* Database Status */}
      <DatabaseStatus />
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-deep-space-blue to-blue-green bg-clip-text text-transparent">Welcome back, {user?.name}</h1>
          <p className="text-blue-green font-semibold mt-2">Here's what's happening at {tenant?.name || 'your school'} today</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className="bg-gradient-to-r from-amber-flame to-princeton-orange text-white shadow-lg font-bold px-4 py-2">
            🇰🇪 CBC Compliant
          </Badge>
          <Badge className="bg-gradient-to-r from-sky-blue-light to-blue-green text-white shadow-lg font-bold px-4 py-2">
            NEMIS Ready
          </Badge>
        </div>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className={`bg-gradient-to-br ${stat.gradientFrom} ${stat.gradientTo} border-2 ${stat.borderColor} hover:shadow-xl hover:scale-105 transition-all duration-300`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-deep-space-blue mb-2">{stat.title}</p>
                    <p className="text-3xl font-bold text-deep-space-blue">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className={`h-4 w-4 mr-1 ${
                        stat.changeType === 'positive' ? 'text-emerald-500' : 'text-red-500'
                      }`} />
                      <span className={`text-sm font-semibold ${
                        stat.changeType === 'positive' ? 'text-emerald-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded-full bg-white shadow-md">
                    <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card className="border-2 border-blue-green/30 bg-gradient-to-br from-blue-green/10 to-sky-blue-light/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-blue-green">
              <Target className="h-5 w-5" />
              <span className="font-bold">Quick Actions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                const colors = [
                  "bg-blue-green text-white",
                  "bg-sky-blue-light text-deep-space-blue",
                  "bg-amber-flame text-white",
                  "bg-princeton-orange text-white"
                ];
                return (
                  <Button
                    key={index}
                    className={`h-auto p-4 flex flex-col items-center space-y-2 border-0 hover:shadow-xl hover:scale-110 transition-all duration-300 ${colors[index % colors.length]}`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs font-bold text-center">{action.label}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Attendance Trend */}
        <Card className="border-2 border-blue-green/30 bg-gradient-to-br from-blue-green/10 to-sky-blue-light/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-blue-green">
              <LineChartIcon className="h-5 w-5" />
              <span className="font-bold">Attendance Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#219ebc" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8ecae6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="month" stroke="#023047" />
                <YAxis stroke="#023047" domain={[94, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #219ebc' }} />
                <Area type="monotone" dataKey="attendance" stroke="#219ebc" strokeWidth={2} fillOpacity={1} fill="url(#colorAttendance)" />
                <Line type="monotone" dataKey="target" stroke="#ffb703" strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grade Distribution */}
        <Card className="border-2 border-amber-flame/30 bg-gradient-to-br from-amber-flame/10 to-princeton-orange/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-amber-flame">
              <BarChart3 className="h-5 w-5" />
              <span className="font-bold">Grade Distribution</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fee Collection Trend */}
        <Card className="border-2 border-amber-flame/30 bg-gradient-to-br from-amber-flame/10 to-princeton-orange/10 shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-amber-flame">
              <BarChart3 className="h-5 w-5" />
              <span className="font-bold">Weekly Fee Collection</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feeCollectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="week" stroke="#023047" />
                <YAxis stroke="#023047" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #ffb703' }} />
                <Legend />
                <Bar dataKey="collected" fill="#ffb703" name="Collected (KES)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="pending" fill="#fb8500" name="Pending (KES)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Class Performance */}
      <Card className="border-2 border-blue-green/30 bg-gradient-to-br from-blue-green/10 to-sky-blue-light/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-green">
            <BarChart3 className="h-5 w-5" />
            <span className="font-bold">Class Performance Comparison</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={classPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis dataKey="class" stroke="#023047" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#023047" domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '2px solid #219ebc' }} />
              <Legend />
              <Bar dataKey="average" fill="#219ebc" name="Class Average" radius={[8, 8, 0, 0]} />
              <Bar dataKey="target" fill="#8ecae6" name="Target (75)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Upcoming Tasks and Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Tasks */}
        <Card className="border-2 border-amber-flame/30 bg-gradient-to-br from-amber-flame/10 to-princeton-orange/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-amber-flame">
              <Clock className="h-5 w-5" />
              <span className="font-bold">Upcoming Deadlines</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-amber-flame/20 hover:shadow-md transition-all">
                  <div>
                    <p className="font-semibold text-deep-space-blue">{task.title}</p>
                    <p className="text-sm text-blue-green">{task.date}</p>
                  </div>
                  <Badge className={task.priority === 'high' ? 'bg-amber-flame text-white' : 'bg-blue-green text-white'}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-2 border-blue-green/30 bg-gradient-to-br from-blue-green/10 to-sky-blue-light/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-blue-green">
              <CheckCircle className="h-5 w-5" />
              <span className="font-bold">Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 border-l-4 border-l-blue-green bg-white rounded-r-lg hover:shadow-md transition-all">
                  <div className={`p-2 rounded-full ${
                    activity.status === 'success' ? 'bg-blue-green/20' :
                    activity.status === 'warning' ? 'bg-amber-flame/20' : 'bg-sky-blue-light/20'
                  }`}>
                    {activity.status === 'success' ? (
                      <CheckCircle className="h-4 w-4 text-blue-green" />
                    ) : activity.status === 'warning' ? (
                      <AlertTriangle className="h-4 w-4 text-amber-flame" />
                    ) : (
                      <Clock className="h-4 w-4 text-blue-green" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-deep-space-blue">{activity.title}</p>
                    <p className="text-sm text-blue-green">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CBC Compliance Status */}
      <Card className="border-2 border-blue-green/30 bg-gradient-to-br from-blue-green/10 to-sky-blue-light/10 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-green">
            <GraduationCap className="h-5 w-5" />
            <span className="font-bold">CBC Compliance Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border border-blue-green/20">
              <div className="text-3xl font-bold text-blue-green">245</div>
              <div className="text-sm font-semibold text-deep-space-blue mt-1">Students with UPI Numbers</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-blue-green/20">
              <div className="text-3xl font-bold text-blue-green">89%</div>
              <div className="text-sm font-semibold text-deep-space-blue mt-1">SBA Tasks Completed</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-amber-flame/20">
              <div className="text-3xl font-bold text-amber-flame">100%</div>
              <div className="text-sm font-semibold text-deep-space-blue mt-1">ODPC Compliance</div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-green/20 rounded-lg border-2 border-blue-green/40">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-blue-green flex-shrink-0" />
              <span className="text-deep-space-blue font-bold">
                Your school is fully compliant with CBC requirements and ready for KNEC submissions
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}