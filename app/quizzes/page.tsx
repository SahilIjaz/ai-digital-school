"use client";

import { useState, useEffect } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { Trophy, Clock, Star, Target, Play, Award } from "lucide-react";

interface Quiz {
  _id: string;
  title: string;
  subject: string;
  class: number;
  difficulty: string;
  timeLimit: number;
  questions: any[];
}

export default function QuizzesPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuizzes();
  }, [selectedDifficulty]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const url = selectedDifficulty === "all"
        ? "/api/quizzes"
        : `/api/quizzes?difficulty=${selectedDifficulty}`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch quizzes");
      }

      setQuizzes(data.quizzes);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredQuizzes = quizzes;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "text-green-600 bg-green-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "hard":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getSubjectColor = (subject: string) => {
    const colors: Record<string, string> = {
      Mathematics: "bg-blue-100 text-blue-700",
      English: "bg-purple-100 text-purple-700",
      Science: "bg-green-100 text-green-700",
      Urdu: "bg-pink-100 text-pink-700",
    };
    return colors[subject] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gaming Tests & Quizzes
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Play games to study, take fun quizzes, and test your knowledge across all subjects
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center bg-blue-50">
            <Trophy className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">25+</p>
            <p className="text-sm text-gray-600">Total Quizzes</p>
          </Card>
          <Card className="text-center bg-green-50">
            <Star className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">1,240</p>
            <p className="text-sm text-gray-600">Points Earned</p>
          </Card>
          <Card className="text-center bg-yellow-50">
            <Award className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-600">Completed</p>
          </Card>
          <Card className="text-center bg-purple-50">
            <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">85%</p>
            <p className="text-sm text-gray-600">Avg Score</p>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Filter by Difficulty</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedDifficulty === "all" ? "primary" : "outline"}
              onClick={() => setSelectedDifficulty("all")}
            >
              All Quizzes
            </Button>
            <Button
              variant={selectedDifficulty === "easy" ? "primary" : "outline"}
              onClick={() => setSelectedDifficulty("easy")}
            >
              Easy
            </Button>
            <Button
              variant={selectedDifficulty === "medium" ? "primary" : "outline"}
              onClick={() => setSelectedDifficulty("medium")}
            >
              Medium
            </Button>
            <Button
              variant={selectedDifficulty === "hard" ? "primary" : "outline"}
              onClick={() => setSelectedDifficulty("hard")}
            >
              Hard
            </Button>
          </div>
        </Card>

        {/* Quizzes Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Quizzes</h2>

          {loading ? (
            <Card className="text-center py-12">
              <p className="text-gray-600">Loading quizzes...</p>
            </Card>
          ) : error ? (
            <Card className="text-center py-12">
              <p className="text-red-600">{error}</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredQuizzes.map((quiz) => (
                <Card key={quiz._id} hover className="flex flex-col">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${getSubjectColor(
                        quiz.subject
                      )}`}
                    >
                      {quiz.subject}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${getDifficultyColor(
                        quiz.difficulty
                      )}`}
                    >
                      {quiz.difficulty}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">{quiz.title}</h3>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Target className="h-4 w-4 mr-2" />
                      <span>Class {quiz.class}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{quiz.timeLimit} minutes</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-2" />
                      <span>{quiz.questions.length} questions</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-4">
                  <Play className="h-4 w-4 mr-2" />
                  Start Quiz
                </Button>
              </Card>
            ))}

            {filteredQuizzes.length === 0 && !loading && !error && (
              <Card className="text-center py-12 col-span-full">
                <Trophy className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">
                  No quizzes found for the selected difficulty level.
                </p>
              </Card>
            )}
          </div>
          )}
        </div>

        {/* How It Works */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">How Gaming Tests Work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h4 className="font-bold mb-2">Choose Your Quiz</h4>
              <p className="text-sm text-blue-100">
                Select a quiz based on subject and difficulty level
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h4 className="font-bold mb-2">Play & Learn</h4>
              <p className="text-sm text-blue-100">
                Answer questions in a fun, game-like environment
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h4 className="font-bold mb-2">Earn Rewards</h4>
              <p className="text-sm text-blue-100">
                Get points, badges, and track your progress
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
