import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import {
  BookOpen,
  GraduationCap,
  Trophy,
  Users,
  Globe,
  Award,
  Sparkles,
  Target,
  Brain,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-blue-600" />,
      title: "Quality Education",
      description: "Learn like a real school with comprehensive subjects for classes 1-10",
    },
    {
      icon: <Trophy className="h-8 w-8 text-green-600" />,
      title: "Gaming Tests",
      description: "Play games to study and give tests & exams in a fun, engaging way",
    },
    {
      icon: <Award className="h-8 w-8 text-yellow-600" />,
      title: "Scholarships",
      description: "Access information about scholarships for Pakistani students",
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "Expert Consultants",
      description: "Get guidance from experienced education consultants",
    },
    {
      icon: <Globe className="h-8 w-8 text-red-600" />,
      title: "Study Abroad",
      description: "Learn how to pursue education opportunities abroad",
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-indigo-600" />,
      title: "Mini School",
      description: "Register as a student and upgrade to new classes as you progress",
    },
  ];

  const benefits = [
    {
      icon: <Target className="h-6 w-6" />,
      text: "Specially designed for Pakistani students",
    },
    {
      icon: <Brain className="h-6 w-6" />,
      text: "AI-powered learning experience",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      text: "Gamified learning to make studying fun",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to{" "}
            <span className="text-blue-600">AI Digital School</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-4">
            for Class 1–10
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            A complete educational hub for Pakistani students. Learn like a real school,
            play games to study, give tests & exams, and explore opportunities for your bright future.
          </p>

          {/* Benefits Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border"
              >
                <span className="text-blue-600">{benefit.icon}</span>
                <span className="text-sm font-medium text-gray-700">
                  {benefit.text}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Register Now
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          How It Works
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Get started with our platform in three simple steps
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <Card hover className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Learn Like a Real School</h3>
            <p className="text-gray-600">
              Access comprehensive subjects and lessons designed for your class level
            </p>
          </Card>

          <Card hover className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600">2</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Play Games to Study</h3>
            <p className="text-gray-600">
              Engage with interactive quizzes and gaming tests to make learning fun
            </p>
          </Card>

          <Card hover className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-600">3</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Give Tests & Exams</h3>
            <p className="text-gray-600">
              Test your knowledge and track your progress through regular assessments
            </p>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Everything You Need to Excel
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our platform offers a complete educational ecosystem designed specifically for Pakistani students
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover>
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits for Pakistani Students */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Benefits for Pakistan&apos;s Students
          </h2>
          <p className="text-center text-blue-100 mb-8 max-w-2xl mx-auto">
            Specially designed curriculum and resources tailored for the Pakistani education system
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-lg p-2 mt-1">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Aligned with Pakistani Curriculum</h4>
                <p className="text-blue-100 text-sm">
                  Content follows the standard Pakistani education syllabus for classes 1-10
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-lg p-2 mt-1">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Local Scholarship Information</h4>
                <p className="text-blue-100 text-sm">
                  Access to PEEF, Ehsaas, and other scholarships available in Pakistan
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-lg p-2 mt-1">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Study Abroad Guidance</h4>
                <p className="text-blue-100 text-sm">
                  Specialized guidance for Pakistani students seeking international education
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="bg-white/20 rounded-lg p-2 mt-1">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Expert Pakistani Consultants</h4>
                <p className="text-blue-100 text-sm">
                  Connect with experienced education consultants who understand your needs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Ready to Start Your Learning Journey?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of Pakistani students who are already learning, playing, and excelling with AI Digital School
        </p>
        <Link href="/register">
          <Button size="lg" className="text-lg px-8">
            Get Started for Free
          </Button>
        </Link>
      </section>
    </div>
  );
}
