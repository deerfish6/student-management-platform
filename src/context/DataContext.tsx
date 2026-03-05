import { createContext, useContext, useMemo, useState, useCallback } from "react";
import type { ReactNode } from "react";
import { initialStudents, initialCourses, subjects, type Student, type Course, type SubjectKey } from "../mock/data";

type DataContextType = {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  courses: Course[];
  addCourse: (name: string) => void;
  removeCourse: (name: string) => void;
  exportCSV: () => void;
};

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const addCourse = useCallback((name: string) => {
    if (!name || courses.find((c) => c.name === name)) return;
    setCourses((cs) => [...cs, { name }]);
  }, [courses]);
  const removeCourse = useCallback((name: string) => {
    setCourses((cs) => cs.filter((c) => c.name !== name));
  }, []);

  const exportCSV = useCallback(() => {
    const headers = ["姓名", "学号", ...subjects.map((s) => s.label)];
    const rows = students.map((s) => [
      s.name,
      s.studentId,
      ...subjects.map((sub) => String(s.scores[sub.key as SubjectKey]?.at(-1) ?? "")),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "成绩单.csv";
    a.click();
    URL.revokeObjectURL(url);
  }, [students]);

  const value = useMemo(
    () => ({ students, setStudents, courses, addCourse, removeCourse, exportCSV }),
    [students, courses, addCourse, removeCourse, exportCSV]
  );
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
