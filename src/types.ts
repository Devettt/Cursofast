export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string; // Vintage rich text lecture/transcript
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  };
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Instructor {
  name: string;
  bio: string;
  title: string;
  avatar: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  duration: number; // in hours
  difficulty: "Iniciante" | "Intermediário" | "Avançado";
  category: string;
  modules: Module[];
  instructor: Instructor;
  accentColor: string; // For gorgeous vintage layout touches
}

export interface Student {
  name: string;
  email: string;
  purchasedCourses: string[]; // Course IDs
  completedLessons: string[]; // Lesson IDs
}

export interface Certificate {
  id: string;
  studentName: string;
  courseTitle: string;
  courseId: string;
  issueDate: string;
  verificationCode: string;
  workload: number;
}
