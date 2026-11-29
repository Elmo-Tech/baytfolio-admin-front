import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui";
import { TabCount } from "@/shared/components/common";

import { useQueryStates } from "nuqs";

import { promotionsParams } from "../utils/promotions-params";

import { promotionsTabs } from "../constants/promotions.constants";

export const PromotionsTabs = () => {
  const [{ tab }, setParams] = useQueryStates(promotionsParams);

  return (
    <Tabs value={tab} className="pb-5">
      <TabsList className="grid sm:grid-cols-3">
        {promotionsTabs.map(({ value, label, count, icon: Icon }) => {
          return (
            <TabsTrigger
              key={value}
              value={value}
              onClick={() => {
                setParams({
                  tab: value,
                  page: 1,
                  search: "",
                  type: "all",
                });
              }}
            >
              <Icon className="size-4" />

              {label}

              {typeof count === "number" && <TabCount count={count} />}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
};
