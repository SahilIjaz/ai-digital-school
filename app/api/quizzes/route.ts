import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Quiz from "@/models/Quiz";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const difficulty = searchParams.get("difficulty");
    const subject = searchParams.get("subject");
    const studentClass = searchParams.get("class");

    let filter: any = {};

    if (difficulty && difficulty !== "all") {
      filter.difficulty = difficulty;
    }

    if (subject) {
      filter.subject = subject;
    }

    if (studentClass) {
      filter.class = parseInt(studentClass);
    }

    const quizzes = await Quiz.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ quizzes }, { status: 200 });
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    return NextResponse.json(
      { error: "Failed to fetch quizzes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { title, subject, class: quizClass, difficulty, timeLimit, questions } = body;

    const quiz = await Quiz.create({
      title,
      subject,
      class: parseInt(quizClass),
      difficulty,
      timeLimit: parseInt(timeLimit),
      questions,
    });

    return NextResponse.json(
      {
        message: "Quiz created successfully",
        quiz,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating quiz:", error);
    return NextResponse.json(
      { error: "Failed to create quiz" },
      { status: 500 }
    );
  }
}
