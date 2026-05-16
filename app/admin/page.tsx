'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, TrendingUp, LogOut, Menu, X, CheckCircle2, XCircle, Clock as ClockIcon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';

type AdminView = 'dashboard' | 'appointments' | 'calendar' | 'availability';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginForm({ email: '', password: '' });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Card className="border-none shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 mx-auto mb-4">
                <span className="text-2xl font-bold text-white">SD</span>
              </div>
              <CardTitle className="text-2xl">Admin Dashboard</CardTitle>
              <p className="text-gray-600">Sign in to manage appointments</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    placeholder="admin@sdai.com.au"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <Input
                    id="password"
                    type="password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                  <span className="text-sm font-bold text-white">SD</span>
                </div>
                <span className="font-semibold text-gray-900 hidden sm:block">Admin Dashboard</span>
              </div>
            </div>

            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-4 space-y-2">
            {[
              { id: 'dashboard' as AdminView, label: 'Dashboard', icon: TrendingUp },
              { id: 'appointments' as AdminView, label: 'Appointments', icon: Calendar },
              { id: 'calendar' as AdminView, label: 'Calendar View', icon: Calendar },
              { id: 'availability' as AdminView, label: 'Availability', icon: Clock },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 p-4 lg:p-8">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'appointments' && <AppointmentsView />}
          {currentView === 'calendar' && <CalendarView />}
          {currentView === 'availability' && <AvailabilityView />}
        </main>
      </div>
    </div>
  );
}

function DashboardView() {
  const stats = [
    { label: 'Total Bookings', value: '127', change: '+12%', icon: Users, color: 'bg-blue-500' },
    { label: 'Upcoming', value: '23', change: '+5%', icon: Calendar, color: 'bg-green-500' },
    { label: 'Completed', value: '98', change: '+8%', icon: CheckCircle2, color: 'bg-purple-500' },
    { label: 'Cancelled', value: '6', change: '-2%', icon: XCircle, color: 'bg-red-500' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600">Overview of your clinic's performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                  <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
                <span className={`text-sm font-medium ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Sarah Johnson', service: 'Dental Implants', time: 'Today, 2:00 PM', status: 'confirmed' },
                { name: 'Michael Chen', service: 'Cosmetic Dentistry', time: 'Today, 3:30 PM', status: 'pending' },
                { name: 'Emma Williams', service: 'General Checkup', time: 'Tomorrow, 9:00 AM', status: 'confirmed' },
                { name: 'James Brown', service: 'Wisdom Teeth', time: 'Tomorrow, 11:00 AM', status: 'pending' },
              ].map((apt) => (
                <div key={apt.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{apt.name}</p>
                    <p className="text-sm text-gray-600">{apt.service}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{apt.time}</p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Peak Booking Times</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: '9:00 AM - 11:00 AM', bookings: 35, percentage: 28 },
                { time: '11:00 AM - 1:00 PM', bookings: 25, percentage: 20 },
                { time: '1:00 PM - 3:00 PM', bookings: 30, percentage: 24 },
                { time: '3:00 PM - 5:00 PM', bookings: 37, percentage: 28 },
              ].map((slot) => (
                <div key={slot.time}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{slot.time}</span>
                    <span className="font-medium">{slot.bookings} bookings</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${slot.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

function AppointmentsView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
          Appointments
        </h1>
        <p className="text-gray-600">Manage all patient appointments</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Patient</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Service</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date & Time</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Sarah Johnson', email: 'sarah@example.com', service: 'Dental Implants', date: '2024-05-03', time: '14:00', status: 'confirmed' },
                  { name: 'Michael Chen', email: 'michael@example.com', service: 'Cosmetic Dentistry', date: '2024-05-03', time: '15:30', status: 'pending' },
                  { name: 'Emma Williams', email: 'emma@example.com', service: 'General Checkup', date: '2024-05-04', time: '09:00', status: 'confirmed' },
                  { name: 'James Brown', email: 'james@example.com', service: 'Wisdom Teeth', date: '2024-05-04', time: '11:00', status: 'pending' },
                  { name: 'Lisa Davis', email: 'lisa@example.com', service: 'Preventive Care', date: '2024-05-05', time: '10:00', status: 'confirmed' },
                ].map((apt) => (
                  <tr key={apt.name} className="border-b border-gray-100">
                    <td className="py-4 px-4">
                      <p className="font-medium text-gray-900">{apt.name}</p>
                      <p className="text-sm text-gray-600">{apt.email}</p>
                    </td>
                    <td className="py-4 px-4 text-gray-700">{apt.service}</td>
                    <td className="py-4 px-4 text-gray-700">
                      {new Date(apt.date).toLocaleDateString('en-AU')} at {apt.time}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        apt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        apt.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">View</Button>
                        <Button size="sm">Confirm</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CalendarView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
          Calendar View
        </h1>
        <p className="text-gray-600">View appointments by date</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center font-medium text-gray-700 py-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }, (_, i) => {
              const day = i - 2;
              const isCurrentMonth = day > 0 && day <= 31;
              const hasAppointments = [3, 4, 5, 8, 10, 15, 17, 22, 24, 29].includes(day);
              const isToday = day === 3;

              return (
                <div
                  key={i}
                  className={`aspect-square rounded-lg p-2 ${
                    isCurrentMonth
                      ? isToday
                        ? 'bg-primary-600 text-white'
                        : 'bg-white border border-gray-200 hover:border-primary-300'
                      : 'bg-gray-50'
                  }`}
                >
                  {isCurrentMonth && (
                    <>
                      <span className="text-sm font-medium">{day}</span>
                      {hasAppointments && (
                        <div className="mt-1 space-y-1">
                          <div className="h-1.5 w-full rounded-full bg-primary-400" />
                          <div className="h-1.5 w-2/3 rounded-full bg-accent-400" />
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function AvailabilityView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
          Availability
        </h1>
        <p className="text-gray-600">Manage your clinic's available time slots</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
              <div key={day} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{day}</p>
                  <p className="text-sm text-gray-600">9:00 AM - 5:00 PM</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Available</span>
                  <div className="w-12 h-6 bg-primary-600 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            ))}

            {['Saturday', 'Sunday'].map((day) => (
              <div key={day} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{day}</p>
                  <p className="text-sm text-gray-600">Closed</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Unavailable</span>
                  <div className="w-12 h-6 bg-gray-300 rounded-full relative">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-medium text-gray-900 mb-4">Block Time Slot</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input type="date" />
              <select className="flex h-11 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm">
                <option>9:00 AM</option>
                <option>9:30 AM</option>
                <option>10:00 AM</option>
                <option>10:30 AM</option>
                <option>11:00 AM</option>
                <option>11:30 AM</option>
                <option>12:00 PM</option>
                <option>12:30 PM</option>
                <option>1:00 PM</option>
                <option>1:30 PM</option>
                <option>2:00 PM</option>
                <option>2:30 PM</option>
                <option>3:00 PM</option>
                <option>3:30 PM</option>
                <option>4:00 PM</option>
                <option>4:30 PM</option>
              </select>
              <Button>Block Slot</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
