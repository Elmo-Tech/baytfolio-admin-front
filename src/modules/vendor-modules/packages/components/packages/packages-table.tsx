import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { PackagesTableRow } from "./packages-table-row";

import { packagesList } from "../../data/packages.data";

const tableHeadings = [
  "الباقة",
  "عدد الغرف",
  "السعر",
  "الحالة",
  "آخر تحديث",
  "الإجراءات",
];

export const PackagesTable = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {tableHeadings.map((heading) => (
            <TableHead key={heading}>{heading}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {packagesList.map((packageItem) => (
          <PackagesTableRow key={packageItem.id} packageItem={packageItem} />
        ))}
      </TableBody>
    </Table>
  );
};
