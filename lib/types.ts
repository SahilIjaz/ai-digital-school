export interface Student {
  id: string;
  name: string;
  age: number;
  class: number;
  email?: string;
  password?: string;
  registrationDate: Date;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  class: number;
  difficulty: "easy" | "medium" | "hard";
  questions: Question[];
  timeLimit: number; // in minutes
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  description: string;
  eligibility: string[];
  deadline: string;
  amount: string;
  link: string;
}

export interface Consultant {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  image: string;
  rating: number;
  availability: string;
}
