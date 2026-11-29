import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { TeamUsersTableRow } from "./team-users-table-row";

import { teamUsersData } from "../../data/team-users.data";

export const TeamUsersTable = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="ps-4">المستخدم</TableHead>
          <TableHead>البريد الإلكتروني</TableHead>
          <TableHead className="text-center">الدور الإداري</TableHead>
          <TableHead className="text-center">الحالة</TableHead>
          <TableHead className="text-center">آخر دخول</TableHead>
          <TableHead className="text-center">إجراءات</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {teamUsersData.length === 0 ? (
          <TableRow>
            <TableHead
              colSpan={6}
              className="py-10 text-center text-text-muted"
            >
              لا توجد نتائج مطابقة للبحث أو التصفية الحالية.
            </TableHead>
          </TableRow>
        ) : (
          teamUsersData.map((user) => (
            <TeamUsersTableRow key={user.id} user={user} />
          ))
        )}
      </TableBody>
    </Table>
  );
};
