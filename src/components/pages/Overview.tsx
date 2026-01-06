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
  FileText
} from 'lucide-react';

export function Overview() {
  const { user, tenant } = useAuth();

  const stats = [
    {
      title: "Total Students",
      value: "245",
      change: "+12",
      changeType: "positive" as const,
      icon: Users,
      gradientFrom: "from-blue-50",
      gradientTo: "to-sky-blue-100",
      iconColor: "text-blue-green",
      borderColor: "border-blue-green/30"
    },
    {
      title: "CBC Assessments",
      value: "89%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: BookOpen,
      gradientFrom: "from-sky-blue-50",
      gradientTo: "to-blue-50",
      iconColor: "text-sky-blue-light",
      borderColor: "border-sky-blue-light/30"
    },
    {
      title: "Fee Collection",
      value: "KES 2.4M",
      change: "+15%",
      changeType: "positive" as const,
      icon: CreditCard,
      gradientFrom: "from-amber-50",
      gradientTo: "to-orange-50",
      iconColor: "text-amber-flame",
      borderColor: "border-amber-flame/30"
    },
    {
      title: "Attendance Rate",
      value: "98.5%",
      change: "-0.3%",
      changeType: "negative" as const,
      icon: Calendar,
      gradientFrom: "from-orange-50",
      gradientTo: "to-red-50",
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
        <Card className="border-2 border-blue-green/40 bg-gradient-to-br from-sky-blue-light/20 to-blue-50 shadow-lg">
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
                  "bg-gradient-to-br from-sky-blue-light to-blue-green",
                  "bg-gradient-to-br from-blue-green to-deep-space-blue",
                  "bg-gradient-to-br from-amber-flame to-princeton-orange",
                  "bg-gradient-to-br from-princeton-orange to-amber-flame"
                ];
                return (
                  <Button
                    key={index}
                    className={`h-auto p-4 flex flex-col items-center space-y-2 text-white border-0 hover:shadow-xl hover:scale-110 transition-all duration-300 ${colors[index % colors.length]}`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs font-bold text-center">{action.label}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="border-2 border-amber-flame/40 bg-gradient-to-br from-amber-flame/15 to-princeton-orange/10 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-princeton-orange">
              <Clock className="h-5 w-5" />
              <span className="font-bold">Upcoming Deadlines</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-amber-flame/10 rounded-lg border border-amber-flame/20 hover:shadow-md transition-all">
                  <div>
                    <p className="font-semibold text-deep-space-blue">{task.title}</p>
                    <p className="text-sm text-blue-green">{task.date}</p>
                  </div>
                  <Badge className={task.priority === 'high' ? 'bg-gradient-to-r from-amber-flame to-princeton-orange text-white' : 'bg-gradient-to-r from-sky-blue-light to-blue-green text-white'}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-2 border-sky-blue-light/40 bg-gradient-to-br from-sky-blue-light/15 to-blue-50 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-green">
            <CheckCircle className="h-5 w-5" />
            <span className="font-bold">Recent Activity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 border-l-4 border-l-blue-green bg-gradient-to-r from-blue-green/10 to-transparent rounded-r-lg hover:shadow-md transition-all">
                <div className={`p-2 rounded-full ${
                  activity.status === 'success' ? 'bg-emerald-100' :
                  activity.status === 'warning' ? 'bg-amber-flame/20' : 'bg-sky-blue-light/20'
                }`}>
                  {activity.status === 'success' ? (
                    <CheckCircle className="h-4 w-4 text-emerald-600" />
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

      {/* CBC Compliance Status */}
      <Card className="border-2 border-emerald-400/40 bg-gradient-to-br from-emerald-50 to-teal-50 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-emerald-700">
            <GraduationCap className="h-5 w-5" />
            <span className="font-bold">CBC Compliance Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg border border-emerald-200">
              <div className="text-3xl font-bold text-emerald-600">245</div>
              <div className="text-sm font-semibold text-emerald-700 mt-1">Students with UPI Numbers</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-green/10 to-sky-blue-light/10 rounded-lg border border-blue-green/30">
              <div className="text-3xl font-bold text-blue-green">89%</div>
              <div className="text-sm font-semibold text-deep-space-blue mt-1">SBA Tasks Completed</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-amber-flame/10 to-princeton-orange/10 rounded-lg border border-princeton-orange/30">
              <div className="text-3xl font-bold text-princeton-orange">100%</div>
              <div className="text-sm font-semibold text-deep-space-blue mt-1">ODPC Compliance</div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg border-2 border-emerald-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <span className="text-emerald-800 font-bold">
                Your school is fully compliant with CBC requirements and ready for KNEC submissions
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}