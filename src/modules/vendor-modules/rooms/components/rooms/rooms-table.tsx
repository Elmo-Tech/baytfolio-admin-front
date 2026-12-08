import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { RoomsTableRow } from "./rooms-table-row";

import { roomsList } from "../../data/rooms.data";

const tableHeadings = [
  "الغرفة",
  "التصنيف",
  "السعر",
  "التوفر",
  "الحالة",
  "آخر تحديث",
  "الإجراءات",
];

export const RoomsTable = () => {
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
        {roomsList.map((room) => (
          <RoomsTableRow key={room.id} room={room} />
        ))}
      </TableBody>
    </Table>
  );
};
