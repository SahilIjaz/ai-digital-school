import Card from "@/components/Card";
import Button from "@/components/Button";
import { scholarships } from "@/lib/data";
import { Award, Calendar, DollarSign, CheckCircle, ExternalLink } from "lucide-react";

export default function ScholarshipsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Award className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Scholarships for Pakistani Students
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore scholarship opportunities available for students in Pakistan. Find financial
            support to continue your education.
          </p>
        </div>

        {/* Info Banner */}
        <Card className="mb-8 bg-blue-50 border-blue-200">
          <div className="flex items-start space-x-4">
            <Award className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Why Apply for Scholarships?</h3>
              <p className="text-gray-700 text-sm">
                Scholarships provide financial assistance to deserving students, helping them
                access quality education without financial burden. Many scholarships are
                merit-based, need-based, or both. Don&apos;t miss these opportunities!
              </p>
            </div>
          </div>
        </Card>

        {/* Scholarships List */}
        <div className="space-y-6 mb-8">
          {scholarships.map((scholarship) => (
            <Card key={scholarship.id} hover className="border-l-4 border-blue-500">
              <div className="flex flex-col md:flex-row justify-between">
                <div className="flex-1 mb-4 md:mb-0 md:pr-6">
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="text-2xl font-bold text-gray-900">{scholarship.title}</h2>
                    <Award className="h-6 w-6 text-yellow-500 flex-shrink-0 ml-2" />
                  </div>

                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <span className="font-medium mr-2">Provider:</span>
                    <span>{scholarship.provider}</span>
                  </div>

                  <p className="text-gray-700 mb-4">{scholarship.description}</p>

                  <div className="mb-4">
                    <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Eligibility Criteria:
                    </h4>
                    <ul className="space-y-1 ml-6">
                      {scholarship.eligibility.map((criteria, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          {criteria}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                      <span>
                        <strong>Deadline:</strong> {scholarship.deadline}
                      </span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                      <span>
                        <strong>Amount:</strong> {scholarship.amount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <a
                    href={scholarship.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button className="w-full md:w-auto whitespace-nowrap">
                      Apply Now
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Application Tips */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <h2 className="text-2xl font-bold mb-6">Tips for Scholarship Applications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold mb-2 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                Before You Apply
              </h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li>• Read all eligibility criteria carefully</li>
                <li>• Gather required documents in advance</li>
                <li>• Check application deadlines</li>
                <li>• Understand the scholarship requirements</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2" />
                During Application
              </h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li>• Fill all forms accurately and completely</li>
                <li>• Write clear and honest essays</li>
                <li>• Provide authentic documents</li>
                <li>• Submit before the deadline</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Additional Resources */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Additional Resources</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center bg-green-50">
              <Award className="h-10 w-10 text-green-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">Government Programs</h4>
              <p className="text-sm text-gray-600">
                PEEF, Ehsaas, and other government initiatives
              </p>
            </Card>
            <Card className="text-center bg-purple-50">
              <Award className="h-10 w-10 text-purple-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">Private Organizations</h4>
              <p className="text-sm text-gray-600">
                TCF, Akhuwat, and NGO scholarships
              </p>
            </Card>
            <Card className="text-center bg-blue-50">
              <Award className="h-10 w-10 text-blue-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">Merit-Based Awards</h4>
              <p className="text-sm text-gray-600">
                Excellence scholarships for top performers
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
