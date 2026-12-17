import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function IssueFormSkeleton() {
  return (
    <div className="mx-6 my-6">
      <Card className="w-full sm:max-w-md">
        <CardHeader className="space-y-2">
          <Skeleton height={24} width={140} />
          <Skeleton height={16} width={260} />
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Title field */}
          <div className="space-y-2">
            <Skeleton height={16} width={80} />
            <Skeleton height={36} />
          </div>

          {/* Description / SimpleMDE field */}
          <div className="space-y-2">
            <Skeleton height={16} width={96} />
            <Skeleton height={200} />
            <Skeleton height={14} width="85%" />
          </div>
        </CardContent>

        <CardFooter className="gap-2">
          <Skeleton height={36} width={68} />
          <Skeleton height={36} width={82} />
        </CardFooter>
      </Card>
    </div>
  );
}