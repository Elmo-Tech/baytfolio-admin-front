import {
  BtnV2,
  PagesHeading,
  SharedPagination,
} from "@/shared/components/common";
import { CreatePromotionDialog } from "../components/promotions/create-promotion-dialog";
import { PromotionDetailsDialog } from "../components/promotions/promotion-details-dialog";
import { PromotionsFilters } from "../components/promotions/promotions-filters";
import { PromotionsTable } from "../components/promotions/promotions-table";

import { Plus } from "lucide-react";

import { usePromotions } from "../hooks/use-promotions";

export const PromotionsPage = () => {
  const {
    params,
    selectedRequest,
    onOpenCreate,
    onCloseCreate,
    onOpenRequest,
    onCloseRequest,
    onPageChange,
  } = usePromotions();

  return (
    <div>
      <PagesHeading
        title="الترويج"
        description="أنشئ طلبات الترويج لعناصر معرضك وتابع حالة مراجعتها."
      >
        <BtnV2 type="button" onClick={() => onOpenCreate("room")}>
          <Plus />
          طلب ترويج
        </BtnV2>
      </PagesHeading>

      <div className="space-y-4">
        <PromotionsFilters />
        <PromotionsTable onOpenRequest={onOpenRequest} />
      </div>

      <SharedPagination
        paginationLabel="طلبات"
        currentPage={params.page}
        totalItems={4}
        pageSize={4}
        onPageChange={onPageChange}
        className="pt-4"
      />

      <CreatePromotionDialog
        key={params.create ?? "closed"}
        itemType={params.create ?? null}
        onItemTypeChange={onOpenCreate}
        onClose={onCloseCreate}
      />

      <PromotionDetailsDialog
        request={selectedRequest}
        onClose={onCloseRequest}
      />
    </div>
  );
};
