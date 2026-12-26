"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Skeleton } from "@/components/ui/skeleton";
import { Issue, User } from "@/prisma/generated/client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

function AssignSelect({ issue }: { issue: Issue }) {
  const {
    data: users,
    error,
    isLoading,
  } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: () => axios.get("/api/users").then((res) => res.data),
    staleTime: 60 * 1000, //equals to 60s
    retry: 3,
  });

  if (isLoading) return <Skeleton />;
  if (error) return null;
  return (
    <Select
    defaultValue={issue.assignedToUserId}
      onValueChange={async (userId) => {
        try {
          await axios.patch("/api/issues/" + issue.id, {
            assignedToUserId: userId,
          });
          toast.success("Changes saved");
        } catch {
          toast.error("Changes could not be saved");
        }
      }}
    >
      <SelectTrigger className="flex w-full mt-6">
        <SelectValue>
          {(userId) => users?.find((user) => user.id === userId)?.name ?? "Assign..."}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Suggestions</SelectLabel>
          <SelectItem value={null}>Unassigned</SelectItem>
          {users?.map((user) => (
            <SelectItem key={user.id} value={user.id}>
              {user.name}
            </SelectItem>
          ))} 
        </SelectGroup>
      </SelectContent>
    </Select>

  );
}

export default AssignSelect;
