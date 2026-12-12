import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import IssueAction from "./issueaction";

export default function LoadingTable() {
  const issues = [1, 2, 3, 4, 5];
  return (
    <div>
      <IssueAction />
      <div className="border-2 rounded-md  mx-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-bold text-lg">Issue </TableHead>
              <TableHead className="font-bold text-lg hidden md:table-cell">
                Status{" "}
              </TableHead>
              <TableHead className="font-bold text-lg hidden md:table-cell">
                Created{" "}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.map((issue) => (
              <TableRow key={issue}>
                <TableCell>
                  <Skeleton />
                  <div className="block md:hidden">
                    <Skeleton />
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <Skeleton />
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <Skeleton />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
