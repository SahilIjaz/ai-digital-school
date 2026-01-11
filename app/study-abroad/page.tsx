import Card from "@/components/Card";
import Button from "@/components/Button";
import {
  Globe,
  Plane,
  GraduationCap,
  FileText,
  DollarSign,
  CheckCircle,
  Book,
  Map,
} from "lucide-react";

export default function StudyAbroadPage() {
  const destinations = [
    {
      country: "United Kingdom",
      flag: "🇬🇧",
      universities: "150+",
      programs: "Engineering, Medicine, Business",
      scholarships: "Chevening, Commonwealth",
    },
    {
      country: "United States",
      flag: "🇺🇸",
      universities: "200+",
      programs: "All fields",
      scholarships: "Fulbright, University grants",
    },
    {
      country: "Canada",
      flag: "🇨🇦",
      universities: "100+",
      programs: "Technology, Healthcare",
      scholarships: "Various provincial programs",
    },
    {
      country: "Australia",
      flag: "🇦🇺",
      universities: "80+",
      programs: "Sciences, Engineering",
      scholarships: "Australia Awards",
    },
    {
      country: "Germany",
      flag: "🇩🇪",
      universities: "120+",
      programs: "Engineering, Research",
      scholarships: "DAAD Scholarships",
    },
    {
      country: "Turkey",
      flag: "🇹🇷",
      universities: "90+",
      programs: "Multiple disciplines",
      scholarships: "Türkiye Scholarships",
    },
  ];

  const steps = [
    {
      title: "Research & Choose",
      description: "Research universities, programs, and countries that match your goals",
      icon: <Book className="h-8 w-8" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Prepare Documents",
      description: "Gather transcripts, test scores, and recommendation letters",
      icon: <FileText className="h-8 w-8" />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Apply & Test",
      description: "Submit applications and take required tests (IELTS, SAT, etc.)",
      icon: <GraduationCap className="h-8 w-8" />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Secure Funding",
      description: "Apply for scholarships and arrange financial documentation",
      icon: <DollarSign className="h-8 w-8" />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Get Visa",
      description: "Complete visa application and attend interview",
      icon: <Plane className="h-8 w-8" />,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Travel & Enroll",
      description: "Arrange travel, accommodation, and complete enrollment",
      icon: <Map className="h-8 w-8" />,
      color: "bg-indigo-100 text-indigo-600",
    },
  ];

  const requirements = [
    {
      category: "Academic Requirements",
      items: [
        "Good academic record (usually 60%+ or equivalent)",
        "Completion of relevant prerequisite courses",
        "Strong grades in core subjects",
      ],
    },
    {
      category: "Language Tests",
      items: [
        "IELTS (6.0-7.0 typically required)",
        "TOEFL (80-100 typically required)",
        "PTE Academic (accepted by many universities)",
      ],
    },
    {
      category: "Standardized Tests",
      items: [
        "SAT/ACT for undergraduate programs (US)",
        "GRE for graduate programs",
        "GMAT for business programs",
      ],
    },
    {
      category: "Financial Proof",
      items: [
        "Bank statements showing sufficient funds",
        "Scholarship letters (if applicable)",
        "Sponsor declarations and documents",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Globe className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Study Abroad Guide
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your comprehensive guide to pursuing education abroad. Learn about top destinations,
            application processes, and how Pakistani students can study internationally.
          </p>
        </div>

        {/* Why Study Abroad */}
        <Card className="mb-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">Why Study Abroad?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <GraduationCap className="h-10 w-10 mx-auto mb-3" />
              <h4 className="font-bold mb-2">World-Class Education</h4>
              <p className="text-sm text-blue-100">Access top universities and quality programs</p>
            </div>
            <div className="text-center">
              <Globe className="h-10 w-10 mx-auto mb-3" />
              <h4 className="font-bold mb-2">Global Exposure</h4>
              <p className="text-sm text-blue-100">Experience diverse cultures and perspectives</p>
            </div>
            <div className="text-center">
              <DollarSign className="h-10 w-10 mx-auto mb-3" />
              <h4 className="font-bold mb-2">Career Opportunities</h4>
              <p className="text-sm text-blue-100">Better job prospects and higher earnings</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-10 w-10 mx-auto mb-3" />
              <h4 className="font-bold mb-2">Personal Growth</h4>
              <p className="text-sm text-blue-100">Develop independence and life skills</p>
            </div>
          </div>
        </Card>

        {/* Popular Destinations */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Study Destinations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest, index) => (
              <Card key={index} hover>
                <div className="text-center">
                  <div className="text-5xl mb-3">{dest.flag}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{dest.country}</h3>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <p>
                      <strong>Universities:</strong> {dest.universities}
                    </p>
                    <p>
                      <strong>Popular Programs:</strong> {dest.programs}
                    </p>
                    <p>
                      <strong>Scholarships:</strong> {dest.scholarships}
                    </p>
                  </div>
                  <Button className="w-full" size="sm">
                    Learn More
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Application Process */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Step-by-Step Application Process
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <Card key={index} hover>
                <div className={`${step.color} rounded-lg p-3 inline-block mb-3`}>
                  {step.icon}
                </div>
                <div className="flex items-start mb-2">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-2 flex-shrink-0">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Requirements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {requirements.map((req, index) => (
              <Card key={index}>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  {req.category}
                </h3>
                <ul className="space-y-2">
                  {req.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="text-blue-600 mr-2 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips for Pakistani Students */}
        <Card className="mb-8 bg-green-50 border-green-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Special Tips for Pakistani Students
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-gray-900 mb-3">Before Applying</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Start preparation at least 1-2 years in advance</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Get your documents attested by HEC (Higher Education Commission)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Focus on English language proficiency early</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Research scholarship opportunities thoroughly</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-3">During Application</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Apply to multiple universities to increase chances</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Highlight your unique Pakistani background in essays</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Get strong recommendation letters from teachers</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Keep track of all deadlines and requirements</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <Card className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Need Personalized Guidance?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our expert consultants can help you navigate the entire study abroad process, from
            choosing the right university to visa application.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg">Talk to a Consultant</Button>
            <Button size="lg" variant="outline">
              Download Guide PDF
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
