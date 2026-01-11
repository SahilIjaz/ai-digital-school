"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Link from "next/link";
import {
  BookOpen,
  Trophy,
  Award,
  TrendingUp,
  Calendar,
  Target,
  User,
  LogOut,
} from "lucide-react";
import { classSubjects } from "@/lib/data";

export default function DashboardPage() {
  const router = useRouter();
  const [student, setStudent] = useState<any>(null);
  const [subjects, setSubjects] = useState<string[]>([]);

  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem("isAuthenticated");
    if (!isAuth) {
      router.push("/login");
      return;
    }

    // Get student data
    const studentData = localStorage.getItem("currentStudent");
    if (studentData) {
      const parsedStudent = JSON.parse(studentData);
      setStudent(parsedStudent);
      setSubjects(classSubjects[parsedStudent.class as number] || []);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    router.push("/");
  };

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  const stats = [
    {
      icon: <BookOpen className="h-6 w-6 text-blue-600" />,
      label: "Subjects",
      value: subjects.length,
      color: "bg-blue-50",
    },
    {
      icon: <Trophy className="h-6 w-6 text-yellow-600" />,
      label: "Tests Completed",
      value: "12",
      color: "bg-yellow-50",
    },
    {
      icon: <Award className="h-6 w-6 text-green-600" />,
      label: "Achievements",
      value: "5",
      color: "bg-green-50",
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-purple-600" />,
      label: "Progress",
      value: "78%",
      color: "bg-purple-50",
    },
  ];

  const quickLinks = [
    {
      title: "My Subjects",
      description: "Access your class subjects and lessons",
      href: "/education",
      icon: <BookOpen className="h-8 w-8 text-blue-600" />,
      color: "bg-blue-50",
    },
    {
      title: "Gaming Tests",
      description: "Play quizzes and take tests",
      href: "/quizzes",
      icon: <Trophy className="h-8 w-8 text-green-600" />,
      color: "bg-green-50",
    },
    {
      title: "Scholarships",
      description: "Explore scholarship opportunities",
      href: "/scholarships",
      icon: <Award className="h-8 w-8 text-yellow-600" />,
      color: "bg-yellow-50",
    },
    {
      title: "Study Abroad",
      description: "Learn about studying abroad",
      href: "/study-abroad",
      icon: <Target className="h-8 w-8 text-purple-600" />,
      color: "bg-purple-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Welcome back, {student.name}!
            </h1>
            <p className="text-gray-600 mt-1">
              Class {student.class} • Continue your learning journey
            </p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Student Info Card */}
        <Card className="mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <User className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Student Profile</h2>
                <div className="space-y-1 text-blue-100">
                  <p className="flex items-center">
                    <span className="font-medium mr-2">Name:</span> {student.name}
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">Age:</span> {student.age} years
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">Class:</span> {student.class}
                  </p>
                  <p className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Registered: {new Date(student.registrationDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className={`${stat.color}`}>
              <div className="flex items-center space-x-3">
                <div>{stat.icon}</div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, index) => (
              <Link key={index} href={link.href}>
                <Card hover className={`h-full ${link.color} border-2 hover:border-blue-300`}>
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-3">{link.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600">{link.description}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Your Subjects */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your Subjects (Class {student.class})
          </h2>
          <Card>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {subjects.map((subject, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <p className="font-medium text-gray-900 text-center">{subject}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Upcoming Activities */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Upcoming Activities</h2>
          <Card>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 pb-4 border-b">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Trophy className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">Mathematics Quiz</h4>
                  <p className="text-sm text-gray-600">Chapter 3: Algebra - Due in 2 days</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 pb-4 border-b">
                <div className="bg-green-100 p-2 rounded-lg">
                  <BookOpen className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">English Assignment</h4>
                  <p className="text-sm text-gray-600">Essay writing - Due in 5 days</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Award className="h-5 w-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">Science Test</h4>
                  <p className="text-sm text-gray-600">Chapter 4-6 - Next week</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
