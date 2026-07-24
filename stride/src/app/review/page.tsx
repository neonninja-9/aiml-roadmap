"use client";

import { ReviewFlow } from "@/components/review/ReviewFlow";

/** Weekly Review page — full-screen focused flow, no sidebar */
export default function ReviewPage() {
  return (
    <div className="min-h-screen bg-paper-50">
      <ReviewFlow />
    </div>
  );
}
