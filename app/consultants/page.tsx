import Card from "@/components/Card";
import Button from "@/components/Button";
import { consultants } from "@/lib/data";
import { Users, Star, Clock, Mail, Phone } from "lucide-react";

export default function ConsultantsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Users className="h-16 w-16 text-purple-600 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Expert Education Consultants
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get personalized guidance from experienced education consultants who understand your
            goals and can help you make informed decisions about your education.
          </p>
        </div>

        {/* What We Offer */}
        <Card className="mb-12 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">What Our Consultants Can Help You With</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎓</span>
              </div>
              <h4 className="font-bold mb-2">Career Planning</h4>
              <p className="text-sm text-purple-100">
                Choose the right subjects and career path based on your interests and strengths
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">✈️</span>
              </div>
              <h4 className="font-bold mb-2">Study Abroad</h4>
              <p className="text-sm text-purple-100">
                Navigate the process of studying abroad, from applications to visa guidance
              </p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">💰</span>
              </div>
              <h4 className="font-bold mb-2">Scholarship Guidance</h4>
              <p className="text-sm text-purple-100">
                Find and apply for scholarships that match your profile and needs
              </p>
            </div>
          </div>
        </Card>

        {/* Consultants Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Meet Our Consultants</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {consultants.map((consultant) => (
              <Card key={consultant.id} hover className="text-center">
                <div className="mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto flex items-center justify-center text-white text-3xl font-bold">
                    {consultant.name.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-1">{consultant.name}</h3>

                <p className="text-blue-600 font-medium mb-3">{consultant.specialization}</p>

                <div className="flex items-center justify-center mb-3">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="ml-1 font-bold text-gray-900">{consultant.rating}</span>
                  <span className="ml-1 text-gray-600 text-sm">/5.0</span>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center justify-center">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{consultant.experience} of experience</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{consultant.availability}</span>
                  </div>
                </div>

                <Button className="w-full mb-2">
                  <Mail className="h-4 w-4 mr-2" />
                  Book Consultation
                </Button>
                <Button variant="outline" className="w-full">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <Card className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How Consultation Works
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Choose Consultant</h4>
              <p className="text-sm text-gray-600">
                Select a consultant based on your needs and their expertise
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Book Session</h4>
              <p className="text-sm text-gray-600">
                Schedule a convenient time for your consultation session
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Get Guidance</h4>
              <p className="text-sm text-gray-600">
                Receive personalized advice and actionable recommendations
              </p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-yellow-600">4</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Follow Up</h4>
              <p className="text-sm text-gray-600">
                Get continued support and track your progress
              </p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <Card className="text-center bg-blue-50 border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Need Help Making Important Decisions?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our consultants are here to guide you through your educational journey. Book a free
            consultation today and get expert advice tailored to your goals.
          </p>
          <Button size="lg">
            Schedule Free Consultation
          </Button>
        </Card>
      </div>
    </div>
  );
}
