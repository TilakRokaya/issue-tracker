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
      const query=status?`?status=${status}`:''
      router.push('/issues/lists'+query)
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
