import mongoose from "mongoose";
import Quiz from "../models/Quiz";
import { quizzes } from "../lib/data";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://hssahil2913_db_user:cBiK6oFamX1NwDaE@cluster0.7ifchfb.mongodb.net/ai-digital-school?retryWrites=true&w=majority";

async function seedQuizzes() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log("🗑️  Cleared existing quizzes");

    // Insert quizzes from data
    const insertedQuizzes = await Quiz.insertMany(quizzes);
    console.log(`✅ Inserted ${insertedQuizzes.length} quizzes`);

    // Add more comprehensive quizzes
    const additionalQuizzes = [
      {
        title: "Advanced Mathematics Quiz",
        subject: "Mathematics",
        class: 8,
        difficulty: "hard",
        timeLimit: 25,
        questions: [
          {
            id: "q1",
            question: "Solve for x: 2x + 5 = 15",
            options: ["5", "10", "7.5", "8"],
            correctAnswer: 0,
            points: 15,
          },
          {
            id: "q2",
            question: "What is the area of a circle with radius 7cm? (Use π = 22/7)",
            options: ["154 cm²", "144 cm²", "164 cm²", "174 cm²"],
            correctAnswer: 0,
            points: 15,
          },
          {
            id: "q3",
            question: "Simplify: 3(x + 2) - 2(x - 1)",
            options: ["x + 8", "x + 4", "x + 6", "x + 2"],
            correctAnswer: 0,
            points: 15,
          },
        ],
      },
      {
        title: "Science Basics - Class 5",
        subject: "Science",
        class: 5,
        difficulty: "easy",
        timeLimit: 15,
        questions: [
          {
            id: "q1",
            question: "What is the largest planet in our solar system?",
            options: ["Earth", "Jupiter", "Saturn", "Mars"],
            correctAnswer: 1,
            points: 10,
          },
          {
            id: "q2",
            question: "How many bones are in the human body?",
            options: ["206", "196", "216", "186"],
            correctAnswer: 0,
            points: 10,
          },
          {
            id: "q3",
            question: "What do plants need to make food?",
            options: ["Soil only", "Water only", "Sunlight, water and carbon dioxide", "Air only"],
            correctAnswer: 2,
            points: 10,
          },
        ],
      },
      {
        title: "Urdu Grammar Test",
        subject: "Urdu",
        class: 6,
        difficulty: "medium",
        timeLimit: 20,
        questions: [
          {
            id: "q1",
            question: "کیا ہے؟ (What is a noun?)",
            options: ["اسم", "فعل", "حرف", "ضمیر"],
            correctAnswer: 0,
            points: 10,
          },
          {
            id: "q2",
            question: "اردو کے حروف کی تعداد کتنی ہے؟",
            options: ["35", "38", "40", "42"],
            correctAnswer: 1,
            points: 10,
          },
        ],
      },
      {
        title: "Islamiyat - Basic Knowledge",
        subject: "Islamiyat",
        class: 7,
        difficulty: "easy",
        timeLimit: 15,
        questions: [
          {
            id: "q1",
            question: "How many Surahs are in the Holy Quran?",
            options: ["114", "110", "120", "100"],
            correctAnswer: 0,
            points: 10,
          },
          {
            id: "q2",
            question: "How many pillars of Islam are there?",
            options: ["4", "5", "6", "7"],
            correctAnswer: 1,
            points: 10,
          },
          {
            id: "q3",
            question: "What is the first month of the Islamic calendar?",
            options: ["Muharram", "Ramadan", "Shawwal", "Rajab"],
            correctAnswer: 0,
            points: 10,
          },
        ],
      },
      {
        title: "Pakistan Studies - History",
        subject: "Pakistan Studies",
        class: 9,
        difficulty: "medium",
        timeLimit: 20,
        questions: [
          {
            id: "q1",
            question: "When did Pakistan gain independence?",
            options: ["14 August 1945", "14 August 1947", "14 August 1948", "15 August 1947"],
            correctAnswer: 1,
            points: 10,
          },
          {
            id: "q2",
            question: "Who is known as Quaid-e-Azam?",
            options: ["Allama Iqbal", "Muhammad Ali Jinnah", "Liaquat Ali Khan", "Ayub Khan"],
            correctAnswer: 1,
            points: 10,
          },
          {
            id: "q3",
            question: "What is the national language of Pakistan?",
            options: ["English", "Urdu", "Punjabi", "Sindhi"],
            correctAnswer: 1,
            points: 10,
          },
        ],
      },
      {
        title: "Computer Science Fundamentals",
        subject: "Computer Science",
        class: 10,
        difficulty: "medium",
        timeLimit: 20,
        questions: [
          {
            id: "q1",
            question: "What does CPU stand for?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Computer Processing Utility"],
            correctAnswer: 0,
            points: 10,
          },
          {
            id: "q2",
            question: "Which language is primarily used for web development?",
            options: ["Python", "C++", "HTML/CSS/JavaScript", "Java"],
            correctAnswer: 2,
            points: 10,
          },
          {
            id: "q3",
            question: "What is 8 bits called?",
            options: ["Kilobyte", "Megabyte", "Byte", "Nibble"],
            correctAnswer: 2,
            points: 10,
          },
        ],
      },
    ];

    const moreQuizzes = await Quiz.insertMany(additionalQuizzes);
    console.log(`✅ Inserted ${moreQuizzes.length} additional quizzes`);

    console.log(`\n🎉 Total quizzes in database: ${insertedQuizzes.length + moreQuizzes.length}`);

    // Close connection
    await mongoose.connection.close();
    console.log("✅ Database connection closed");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run the seed function
seedQuizzes();
