'use client'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'

function AssignSelect() {
  return (
    <Select >
      <SelectTrigger className='flex w-full mt-6'>
        <SelectValue >Assign User..</SelectValue>

      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>user..</SelectLabel>

          <SelectItem value={1}>mosh</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default AssignSelect