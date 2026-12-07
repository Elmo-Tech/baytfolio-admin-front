import { useForm } from "react-hook-form";
import { useQueryStates } from "nuqs";
import { zodResolver } from "@hookform/resolvers/zod";

import { showroomIdentityDefaults } from "../data/showroom-identity.data";
import { showroomIdentitySchema } from "../schemas/showroom-identity.schema";
import { showroomProfileParams } from "../utils/showroom-profile-params";

import type { ShowroomTabKey } from "../types/showroom-profile.types";

export const useShowroomProfile = () => {
  const [params, setParams] = useQueryStates(showroomProfileParams);
  const activeTab = params.tab;

  const identityForm = useForm({
    resolver: zodResolver(showroomIdentitySchema),
    defaultValues: showroomIdentityDefaults,
  });

  const onTabChange = (value: string) => {
    void setParams({ tab: value as ShowroomTabKey });
  };

  const onCancelChanges = () => {
    identityForm.reset();
  };

  const onIdentitySubmit = () => {
    // UI phase only: no backend yet.
  };

  return {
    activeTab,
    identityForm,
    onTabChange,
    onCancelChanges,
    onIdentitySubmit,
  };
};
