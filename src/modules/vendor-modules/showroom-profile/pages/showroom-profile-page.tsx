import { Tabs, TabsContent } from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui";
import { PagesHeading } from "@/shared/components/common";

import { contractData } from "../data/contract.data";
import { useShowroomProfile } from "../hooks/use-showroom-profile";
import { ShowroomContract } from "../components/showroom-contract/showroom-contract";
import { ShowroomIdentity } from "../components/showroom-identity/showroom-identity";
import { ShowroomSaveBar } from "../components/showroom-save-bar";
import { ShowroomTabsBar } from "../components/showroom-tabs-bar";
import { ShowroomVerification } from "../components/showroom-verification/showroom-verification";

export const ShowroomProfilePage = () => {
  const {
    activeTab,
    identityForm,
    onTabChange,
    onCancelChanges,
    onIdentitySubmit,
  } = useShowroomProfile();

  return (
    <div>
      <PagesHeading
        title="ملف المعرض"
        description="إدارة هوية معرضك وبياناته الأساسية التي تظهر للعملاء على BaytFolio."
      >
        {activeTab === "contract" && (
          <Badge className="gap-2 bg-background px-3 py-1.5 text-xs font-semibold text-text-secondary">
            <span className="size-2 rounded-full bg-success" />
            {contractData.statusLabel} • رقم العقد: {contractData.number}
          </Badge>
        )}
      </PagesHeading>

      <Tabs value={activeTab} onValueChange={onTabChange}>
        <ShowroomTabsBar activeTab={activeTab} />

        <TabsContent value="identity" className="mt-4">
          <ShowroomIdentity form={identityForm} onSubmit={onIdentitySubmit} />
        </TabsContent>

        <TabsContent value="contract" className="mt-4">
          <ShowroomContract />
        </TabsContent>

        <TabsContent value="verification" className="mt-4">
          <ShowroomVerification />
        </TabsContent>
      </Tabs>

      {activeTab === "identity" && (
        <ShowroomSaveBar onCancel={onCancelChanges} />
      )}
    </div>
  );
};
