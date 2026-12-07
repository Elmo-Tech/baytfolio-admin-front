import { MediaCard } from "./media-card";
import { DetailsCard } from "./details-card";
import { ContactCard } from "./contact-card";

import type { UseFormReturn } from "react-hook-form";

import { showroomIdentityFormId } from "../../constants/showroom-profile.constants";

import type { ShowroomIdentityValues } from "../../types/showroom-profile.types";

interface ShowroomIdentityProps {
  form: UseFormReturn<ShowroomIdentityValues>;
  onSubmit: () => void;
}

export const ShowroomIdentity = ({ form, onSubmit }: ShowroomIdentityProps) => {
  return (
    <form
      id={showroomIdentityFormId}
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <MediaCard />

      <DetailsCard control={form.control} />

      <ContactCard control={form.control} />
    </form>
  );
};
