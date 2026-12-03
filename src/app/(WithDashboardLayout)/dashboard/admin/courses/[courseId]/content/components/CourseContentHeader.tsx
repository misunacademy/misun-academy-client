"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface CourseContentHeaderProps {
  onBack?: () => void;
  onFixLegacy: () => void;
  onAddModule: () => void;
  addModuleDisabled: boolean;
  /** Pass `null` to hide the heading. */
  title?: string | null;
  description?: string;
}

export function CourseContentHeader({
  onBack,
  onFixLegacy,
  onAddModule,
  addModuleDisabled,
  title = "Course Content",
  description = "Manage modules and lessons for this course",
}: CourseContentHeaderProps) {
  const showTitle = title !== null;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {(onBack || showTitle) && (
        <div className="flex items-center gap-4">
          {onBack && (
            <Button variant="ghost" onClick={onBack} className="mb-2">← Back to Courses</Button>
          )}
          {showTitle && (
            <div>
              <h1 className="text-3xl font-bold">{title}</h1>
              {description && <p className="text-muted-foreground">{description}</p>}
            </div>
          )}
        </div>
      )}
      <div className="flex gap-2 sm:ml-auto">
        <Button variant="outline" onClick={onFixLegacy}>Fix Legacy Modules</Button>
        <Button onClick={onAddModule} disabled={addModuleDisabled}>
          <Plus className="h-4 w-4 mr-2" />Add Module
        </Button>
      </div>
    </div>
  );
}
