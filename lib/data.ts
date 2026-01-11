import { Subject, Quiz, Scholarship, Consultant } from "./types";

export const subjects: Subject[] = [
  { id: "1", name: "Mathematics", icon: "📐", description: "Numbers, algebra, geometry and more" },
  { id: "2", name: "English", icon: "📚", description: "Grammar, literature, and communication" },
  { id: "3", name: "Urdu", icon: "📖", description: "Urdu language and literature" },
  { id: "4", name: "Science", icon: "🔬", description: "Physics, Chemistry, and Biology" },
  { id: "5", name: "Islamiyat", icon: "☪️", description: "Islamic studies and education" },
  { id: "6", name: "Pakistan Studies", icon: "🇵🇰", description: "History and culture of Pakistan" },
  { id: "7", name: "Computer Science", icon: "💻", description: "Programming and technology" },
  { id: "8", name: "Social Studies", icon: "🌍", description: "Geography, history, and society" },
];

export const quizzes: Quiz[] = [
  {
    id: "1",
    title: "Basic Mathematics Quiz",
    subject: "Mathematics",
    class: 5,
    difficulty: "easy",
    timeLimit: 15,
    questions: [
      {
        id: "q1",
        question: "What is 5 + 7?",
        options: ["10", "12", "13", "15"],
        correctAnswer: 1,
        points: 10,
      },
      {
        id: "q2",
        question: "What is 9 × 8?",
        options: ["72", "63", "81", "54"],
        correctAnswer: 0,
        points: 10,
      },
      {
        id: "q3",
        question: "What is 100 - 47?",
        options: ["53", "57", "43", "47"],
        correctAnswer: 0,
        points: 10,
      },
    ],
  },
  {
    id: "2",
    title: "English Grammar Test",
    subject: "English",
    class: 6,
    difficulty: "medium",
    timeLimit: 20,
    questions: [
      {
        id: "q1",
        question: "Which is a noun?",
        options: ["Run", "Beautiful", "Book", "Quickly"],
        correctAnswer: 2,
        points: 10,
      },
      {
        id: "q2",
        question: "What is the past tense of 'go'?",
        options: ["Goed", "Went", "Gone", "Going"],
        correctAnswer: 1,
        points: 10,
      },
    ],
  },
];

export const scholarships: Scholarship[] = [
  {
    id: "1",
    title: "Punjab Educational Endowment Fund (PEEF)",
    provider: "Government of Punjab",
    description: "Merit and need-based scholarships for students in Punjab",
    eligibility: ["Pakistani student", "Good academic record", "Financial need"],
    deadline: "June 30, 2026",
    amount: "Up to PKR 50,000/year",
    link: "https://peef.org.pk",
  },
  {
    id: "2",
    title: "Ehsaas Scholarship Programme",
    provider: "Government of Pakistan",
    description: "Financial assistance for deserving students across Pakistan",
    eligibility: ["Class 1-10 students", "Family income below threshold", "Regular attendance"],
    deadline: "Rolling basis",
    amount: "PKR 4,000 - 12,000/year",
    link: "https://ehsaas.pass.gov.pk",
  },
  {
    id: "3",
    title: "TCF Scholarship",
    provider: "The Citizens Foundation",
    description: "Full educational support for underprivileged children",
    eligibility: ["Economically disadvantaged", "Pakistani citizen", "Age 5-16"],
    deadline: "Open year-round",
    amount: "Full tuition coverage",
    link: "https://tcf.org.pk",
  },
];

export const consultants: Consultant[] = [
  {
    id: "1",
    name: "Dr. Ahmed Khan",
    specialization: "Career Counseling & Study Abroad",
    experience: "15 years",
    image: "/consultants/avatar1.jpg",
    rating: 4.9,
    availability: "Mon-Fri, 9 AM - 5 PM",
  },
  {
    id: "2",
    name: "Ms. Fatima Ali",
    specialization: "Academic Planning & Scholarships",
    experience: "10 years",
    image: "/consultants/avatar2.jpg",
    rating: 4.8,
    availability: "Tue-Sat, 10 AM - 6 PM",
  },
  {
    id: "3",
    name: "Mr. Hassan Raza",
    specialization: "International Education Guidance",
    experience: "12 years",
    image: "/consultants/avatar3.jpg",
    rating: 4.7,
    availability: "Mon-Thu, 2 PM - 8 PM",
  },
];

export const classSubjects: Record<number, string[]> = {
  1: ["Mathematics", "English", "Urdu", "General Science"],
  2: ["Mathematics", "English", "Urdu", "General Science"],
  3: ["Mathematics", "English", "Urdu", "General Science", "Islamiyat"],
  4: ["Mathematics", "English", "Urdu", "General Science", "Islamiyat", "Social Studies"],
  5: ["Mathematics", "English", "Urdu", "General Science", "Islamiyat", "Social Studies"],
  6: ["Mathematics", "English", "Urdu", "Science", "Islamiyat", "Pakistan Studies"],
  7: ["Mathematics", "English", "Urdu", "Science", "Islamiyat", "Pakistan Studies", "Computer Science"],
  8: ["Mathematics", "English", "Urdu", "Science", "Islamiyat", "Pakistan Studies", "Computer Science"],
  9: ["Mathematics", "English", "Urdu", "Physics", "Chemistry", "Biology", "Islamiyat", "Pakistan Studies", "Computer Science"],
  10: ["Mathematics", "English", "Urdu", "Physics", "Chemistry", "Biology", "Islamiyat", "Pakistan Studies", "Computer Science"],
};
