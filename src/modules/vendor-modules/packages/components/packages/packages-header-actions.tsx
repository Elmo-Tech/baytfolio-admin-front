import { Link } from "react-router";
import { BtnV2 } from "@/shared/components/common";

import { Plus } from "lucide-react";

import { createPackageRoute } from "../../constants/packages.constants";

export const PackagesHeaderActions = () => {
  return (
    <BtnV2 asChild>
      <Link to={createPackageRoute}>
        <Plus className="size-4" />
        إضافة باقة
      </Link>
    </BtnV2>
  );
};
