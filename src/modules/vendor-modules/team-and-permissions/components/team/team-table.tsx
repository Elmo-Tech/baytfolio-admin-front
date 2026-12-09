import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { TeamTableRow } from "./team-table-row";

import { teamMembers } from "../../data/team-members.data";

export const TeamTable = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>العضو</TableHead>
          <TableHead>الدور</TableHead>
          <TableHead>الحالة</TableHead>
          <TableHead>تاريخ الإضافة</TableHead>
          <TableHead>الإجراءات</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {teamMembers.map((member) => (
          <TeamTableRow key={member.id} member={member} />
        ))}
      </TableBody>
    </Table>
  );
};
