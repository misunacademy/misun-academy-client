"use client";

import { useParams, useRouter } from "next/navigation";
import CourseContentManager from "../components/CourseContentManager";

export default function CourseContentPage() {
  const params = useParams<{ courseId: string }>();
  const router = useRouter();

  return (
    <CourseContentManager
      courseId={params.courseId}
      onBack={() => router.push("/dashboard/admin/courses")}
    />
  );
}
