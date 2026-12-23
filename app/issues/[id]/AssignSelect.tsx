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

function AssignSelect() {
  return (
    <div className="flex w-full md:mt-6   ">
      {" "}
      <Select>
        <SelectTrigger className='w-full'>
          <SelectValue placeholder="Assign User" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              <SelectItem value="tilak">Tilak</SelectItem>
            </SelectLabel>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default AssignSelect;
