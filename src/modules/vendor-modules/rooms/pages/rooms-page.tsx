import { PagesHeading, SharedPagination } from "@/shared/components/common";
import { RoomsFilters } from "../components/rooms/rooms-filters";
import { RoomsHeaderActions } from "../components/rooms/rooms-header-actions";
import { RoomsTable } from "../components/rooms/rooms-table";

import { useQueryStates } from "nuqs";

import { roomsListParams } from "../utils/rooms-params";

export const RoomsPage = () => {
  const [params, setParams] = useQueryStates(roomsListParams);

  return (
    <div>
      <PagesHeading
        title="الغرف"
        description="إدارة الغرف التي تظهر للعملاء على BaytFolio."
      >
        <RoomsHeaderActions />
      </PagesHeading>

      <div className="space-y-4">
        <RoomsFilters />
        <RoomsTable />
      </div>

      <SharedPagination
        paginationLabel="غرفة"
        currentPage={params.page}
        totalItems={23}
        pageSize={6}
        onPageChange={(page) => {
          void setParams({ page });
        }}
        className="pt-4"
      />
    </div>
  );
};
