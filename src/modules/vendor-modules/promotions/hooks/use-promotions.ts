import { useQueryStates } from "nuqs";

import { promotionRequests } from "../data/promotions.data";
import { promotionsListParams } from "../utils/promotions-params";

import type { PromotionItemType } from "../types/promotions.types";

export const usePromotions = () => {
  const [params, setParams] = useQueryStates(promotionsListParams);

  const selectedRequest =
    promotionRequests.find((request) => request.id === params.request) ?? null;

  const onOpenCreate = (itemType: PromotionItemType) => {
    void setParams({ create: itemType });
  };

  const onCloseCreate = () => {
    void setParams({ create: null });
  };

  const onOpenRequest = (requestId: number) => {
    void setParams({ request: requestId });
  };

  const onCloseRequest = () => {
    void setParams({ request: null });
  };

  const onPageChange = (page: number) => {
    void setParams({ page });
  };

  return {
    params,
    selectedRequest,
    onOpenCreate,
    onCloseCreate,
    onOpenRequest,
    onCloseRequest,
    onPageChange,
  };
};
