"use client";

import { useEffect, useState } from "react";
import Card from "@/components/Card";
import { subjects, classSubjects } from "@/lib/data";
import { BookOpen, GraduationCap, ChevronRight } from "lucide-react";

export default function EducationPage() {
  const [selectedClass, setSelectedClass] = useState<number>(1);
  const [availableSubjects, setAvailableSubjects] = useState<string[]>([]);

  useEffect(() => {
    // Try to get student's class from localStorage
    const studentData = localStorage.getItem("currentStudent");
    if (studentData) {
      const student = JSON.parse(studentData);
      setSelectedClass(student.class);
      setAvailableSubjects(classSubjects[student.class] || []);
    } else {
      setAvailableSubjects(classSubjects[1] || []);
    }
  }, []);

  const handleClassChange = (classNum: number) => {
    setSelectedClass(classNum);
    setAvailableSubjects(classSubjects[classNum] || []);
  };

  const getSubjectDetails = (subjectName: string) => {
    return subjects.find(s => s.name === subjectName) || {
      id: subjectName,
      name: subjectName,
      icon: "📚",
      description: "Learn and master this subject"
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <GraduationCap className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Education Center
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore subjects aligned with the Pakistani curriculum for classes 1-10
          </p>
        </div>

        {/* Class Selector */}
        <Card className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Your Class</h2>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <button
                key={num}
                onClick={() => handleClassChange(num)}
                className={`p-3 rounded-lg font-bold transition-all ${
                  selectedClass === num
                    ? "bg-blue-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </Card>

        {/* Subjects Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Subjects for Class {selectedClass}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableSubjects.map((subjectName) => {
              const subject = getSubjectDetails(subjectName);
              return (
                <Card key={subject.id} hover className="cursor-pointer group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{subject.icon}</div>
                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {subject.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{subject.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-600 font-medium">View Lessons</span>
                    <span className="text-gray-500">Class {selectedClass}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Learning Path */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-2xl font-bold mb-2">Your Learning Path</h3>
              <p className="text-blue-100">
                Complete subjects in your current class to unlock the next level
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-center">
                <div className="bg-white/20 rounded-lg px-4 py-2 mb-1">
                  <span className="text-2xl font-bold">{selectedClass}</span>
                </div>
                <span className="text-sm text-blue-100">Current</span>
              </div>
              <ChevronRight className="h-6 w-6" />
              <div className="text-center">
                <div className="bg-white/20 rounded-lg px-4 py-2 mb-1">
                  <span className="text-2xl font-bold">{selectedClass + 1}</span>
                </div>
                <span className="text-sm text-blue-100">Next</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Pakistani Curriculum Info */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <BookOpen className="h-10 w-10 text-blue-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-900 mb-2">Standard Curriculum</h4>
            <p className="text-sm text-gray-600">
              Aligned with Pakistani Board syllabus
            </p>
          </Card>
          <Card className="text-center">
            <GraduationCap className="h-10 w-10 text-green-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-900 mb-2">Expert Teachers</h4>
            <p className="text-sm text-gray-600">
              Content designed by qualified educators
            </p>
          </Card>
          <Card className="text-center">
            <ChevronRight className="h-10 w-10 text-purple-600 mx-auto mb-3" />
            <h4 className="font-bold text-gray-900 mb-2">Progress Tracking</h4>
            <p className="text-sm text-gray-600">
              Monitor your learning journey
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
