'use client'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Status } from "@/prisma/generated/enums";
import { useRouter } from "next/navigation";

const statuses: { label: string; value: Status|null }[] = [
  { label: "All",value:null },
  { label: "Open", value: "OPEN" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Closed", value: "CLOSED" },
];

function IssueStatusFilter() {
  const router=useRouter()
  return (
    <Select items={statuses} onValueChange={(status)=>{
      const params = new URLSearchParams();
      if (status) params.set("status", String(status));

      const orderBy = new URLSearchParams(window.location.search).get("orderBy");
      if (orderBy) params.set("orderBy", orderBy);

      const query = params.toString();
      router.push("/issues/lists" + (query ? `?${query}` : ""));
    }}>
      <SelectTrigger>
        <SelectValue placeholder='select the status'/>
      </SelectTrigger>
      <SelectContent>

          {statuses?.map((status) => (
            <SelectItem key={status.label} value={status.value}>
              {status.label}
            </SelectItem>
          ))}
       
      </SelectContent>
    </Select>
  );
}

export default IssueStatusFilter;
