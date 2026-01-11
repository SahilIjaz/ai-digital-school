import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, email, password, age, class: studentClass } = body;

    // Validation
    if (!name || !email || !password || !age || !studentClass) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if student already exists
    const existingStudent = await Student.findOne({ email: email.toLowerCase() });
    if (existingStudent) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new student
    const student = await Student.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      age: parseInt(age),
      class: parseInt(studentClass),
      registrationDate: new Date(),
    });

    // Return student without password
    const studentData = {
      id: student._id,
      name: student.name,
      email: student.email,
      age: student.age,
      class: student.class,
      registrationDate: student.registrationDate,
    };

    return NextResponse.json(
      {
        message: "Registration successful",
        student: studentData,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Registration failed. Please try again." },
      { status: 500 }
    );
  }
}
