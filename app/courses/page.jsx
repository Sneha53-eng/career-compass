import Link from "next/link";

export default function Courses() {
  const courses = ["javascript", "react", "python"];

  return (
    <div>
      <h1>Courses</h1>

      {courses.map((course) => (
        <div key={course}>
          <Link href={`/quiz/${course}`}>
            <button>{course} Test</button>
          </Link>
        </div>
      ))}
    </div>
  );
}