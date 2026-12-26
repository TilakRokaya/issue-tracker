"use client";
<<<<<<< HEAD

=======
>>>>>>> AssignUser
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
<<<<<<< HEAD
import { User } from "@/prisma/generated/client";
import axios from "axios";
import { useEffect, useState } from "react";

function AssignSelect() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await axios.get<User[]>("/api/users");
      setUsers(data);
    };
    fetchUser();
  }, []);
  return (
    <div className="flex w-full md:mt-6   ">
      {" "}
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Assign User.. " />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Suggestions</SelectLabel>
            {users.map((user) => (
              <SelectItem key={user.id}>{user.name}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
=======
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
>>>>>>> AssignUser
  );
}

export default AssignSelect;
