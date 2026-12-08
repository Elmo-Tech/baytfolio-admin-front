import { PagesHeading, SharedPagination } from "@/shared/components/common";
import { PackagesFilters } from "../components/packages/packages-filters";
import { PackagesHeaderActions } from "../components/packages/packages-header-actions";
import { PackagesTable } from "../components/packages/packages-table";

import { useQueryStates } from "nuqs";

import { packagesListParams } from "../utils/packages-params";

export const PackagesPage = () => {
  const [params, setParams] = useQueryStates(packagesListParams);

  return (
    <div>
      <PagesHeading
        title="باقات التجهيز"
        badge="8 / 15 باقة مستخدمة"
        description="إدارة باقات التجهيز المنشورة وغير المنشورة في معرضك وتحديث تسعيرها."
      >
        <PackagesHeaderActions />
      </PagesHeading>

      <div className="space-y-4">
        <PackagesFilters />
        <PackagesTable />
      </div>

      <SharedPagination
        paginationLabel="باقات"
        currentPage={params.page}
        totalItems={8}
        pageSize={8}
        onPageChange={(page) => {
          void setParams({ page });
        }}
        className="pt-4"
      />
    </div>
  );
};
