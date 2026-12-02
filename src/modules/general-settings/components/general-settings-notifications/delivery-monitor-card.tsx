import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { BtnV2 } from "@/shared/components/common";

import { RotateCw } from "lucide-react";

import { notificationsCopy } from "../../constants/content-notifications-copy.constants";
import { deliveryChannelPresentation } from "../../constants/general-settings.presentation";
import { deliveryAttempts } from "../../data/notifications-settings.data";

export const DeliveryMonitorCard = () => {
  const copy = notificationsCopy.delivery;

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <header className="flex items-start justify-between gap-3 px-5 py-4">
        <div>
          <h2 className="text-base font-bold text-primary">{copy.title}</h2>

          <p className="mt-0.5 text-xs leading-5 text-text-secondary">
            {copy.subtitle}
          </p>
        </div>

        <BtnV2
          type="button"
          variant="white"
          size="icon-sm"
          aria-label={copy.refresh}
        >
          <RotateCw className="size-4" />
        </BtnV2>
      </header>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="ps-5">{copy.columns.channel}</TableHead>
            <TableHead>{copy.columns.message}</TableHead>
            <TableHead>{copy.columns.recipient}</TableHead>
            <TableHead>{copy.columns.status}</TableHead>
            <TableHead>{copy.columns.time}</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {deliveryAttempts.map((attempt) => {
            const channel = deliveryChannelPresentation[attempt.channel];
            const ChannelIcon = channel.icon;

            return (
              <TableRow key={attempt.key}>
                <TableCell className="ps-5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <ChannelIcon className="size-4 text-text-secondary" />

                    <span dir="ltr">{channel.label}</span>
                  </span>
                </TableCell>

                <TableCell>
                  <p className="text-xs font-bold text-primary">
                    {attempt.title}
                  </p>

                  <p className="mt-0.5 text-[11px] text-text-secondary">
                    {attempt.meta}
                  </p>
                </TableCell>

                <TableCell>
                  <span className="text-xs text-text-secondary">
                    {attempt.recipient}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="text-xs font-semibold text-emerald-600">
                    {attempt.statusLabel}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="text-xs text-text-secondary">
                    {attempt.timeAgo}
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </section>
  );
};
