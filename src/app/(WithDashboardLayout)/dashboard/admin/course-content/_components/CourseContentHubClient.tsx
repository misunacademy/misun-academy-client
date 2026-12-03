"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useGetAllCoursesQuery, type CourseResponse } from "@/redux/api/courseApi";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Loader2 } from "lucide-react";
import CourseContentManager from "../../courses/[courseId]/content/components/CourseContentManager";

export default function CourseContentHubClient() {
  const searchParams = useSearchParams();
  const courseIdParam = searchParams.get("courseId") || "";

  const [selectedCourseId, setSelectedCourseId] = useState(courseIdParam);

  const { data: coursesData, isLoading } = useGetAllCoursesQuery({});
  const courses = useMemo(() => (coursesData?.data || []) as CourseResponse[], [coursesData?.data]);

  return (
    <div className="container mx-auto space-y-6 p-6">
      <div className="flex flex-col gap-4 rounded-xl border bg-card p-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Course Content</h1>
          <p className="text-muted-foreground">
            Pick a course, then add or update its modules and lessons — no need to open each course first.
          </p>
        </div>
        <div className="w-full space-y-2 lg:w-[360px]">
          <Label htmlFor="course-select">Course</Label>
          {isLoading ? (
            <div className="flex h-10 items-center gap-2 rounded-md border px-3 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading courses…
            </div>
          ) : (
            <Select value={selectedCourseId} onValueChange={setSelectedCourseId}>
              <SelectTrigger id="course-select">
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                {courses.length === 0 ? (
                  <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                    No courses available
                  </div>
                ) : (
                  courses.map((course) => (
                    <SelectItem key={course._id} value={course._id}>
                      {course.title}
                      {course.status ? ` · ${course.status}` : ""}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          )}
        </div>
      </div>

      {selectedCourseId ? (
        <CourseContentManager
          key={selectedCourseId}
          courseId={selectedCourseId}
          title={null}
          className="space-y-6"
        />
      ) : (
        <Card>
          <CardContent className="py-16 text-center">
            <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Select a course above to manage its modules and lessons.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
