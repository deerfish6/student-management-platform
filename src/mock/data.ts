export type SubjectKey = "math" | "english" | "cs";
export const subjects: { key: SubjectKey; label: string }[] = [
  { key: "math", label: "数学" },
  { key: "english", label: "英语" },
  { key: "cs", label: "计算机" },
];

export type Student = {
  id: number;
  name: string;
  studentId: string;
  className: string;
  scores: Record<SubjectKey, number[]>; // 多次考试
};

export type Course = { name: string };

export const initialCourses: Course[] = subjects.map((s) => ({ name: s.label }));

export const initialStudents: Student[] = [
  {
    id: 1001,
    name: "张三",
    studentId: "2026001",
    className: "计算机1班",
    scores: { math: [78, 82, 88], english: [65, 70, 72], cs: [85, 90, 93] },
  },
  {
    id: 1002,
    name: "李四",
    studentId: "2026002",
    className: "计算机1班",
    scores: { math: [55, 62, 59], english: [58, 61, 64], cs: [60, 66, 72] },
  },
  {
    id: 1003,
    name: "王五",
    studentId: "2026003",
    className: "计算机2班",
    scores: { math: [92, 90, 91], english: [88, 86, 90], cs: [95, 96, 97] },
  },
  {
    id: 1004,
    name: "赵六",
    studentId: "2026004",
    className: "计算机2班",
    scores: { math: [61, 63, 68], english: [70, 72, 74], cs: [58, 60, 65] },
  },
];

export function passRatePerSubject(students: Student[]) {
  const res: { subject: string; rate: number }[] = [];
  for (const s of subjects) {
    const latest = students.map((stu) => stu.scores[s.key].at(-1) ?? 0);
    const pass = latest.filter((x) => x >= 60).length;
    res.push({ subject: s.label, rate: Math.round((pass / latest.length) * 100) });
  }
  return res;
}
