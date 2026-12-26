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

const statuses: { label: string; value?: Status }[] = [
  { label: "All" },
  { label: "Open", value: "OPEN" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Closed", value: "CLOSED" },
];

function IssueStatusFilter() {
  return (
    <Select>
      <SelectTrigger>
        <SelectValue>Select the Status...</SelectValue>
      </SelectTrigger>
      <SelectContent>

          {statuses?.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              {status.label}
            </SelectItem>
          ))}
       
      </SelectContent>
    </Select>
  );
}

export default IssueStatusFilter;
