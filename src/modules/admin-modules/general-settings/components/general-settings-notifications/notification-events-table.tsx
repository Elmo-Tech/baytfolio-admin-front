import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { ChannelStatusCell } from "../../atoms/channel-status-cell";
import { notificationsCopy } from "../../constants/content-notifications-copy.constants";
import { eventDotClassNames } from "../../constants/general-settings.presentation";
import { notificationEvents } from "../../data/notifications-settings.data";

export const NotificationEventsTable = () => {
  const copy = notificationsCopy.events;

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <header className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
        <div>
          <h2 className="text-base font-bold text-primary">{copy.title}</h2>
          <p className="mt-0.5 text-xs leading-5 text-text-secondary">
            {copy.description}
          </p>
        </div>

        <p className="flex items-center gap-2 text-xs text-text-secondary">
          {copy.totalLabel}
          <span className="rounded border border-border px-2 py-1 font-bold text-primary">
            {copy.totalValue}
          </span>
        </p>
      </header>

      <Table className="min-w-225">
        <TableHeader>
          <TableRow>
            <TableHead className="ps-5">{copy.columns.event}</TableHead>
            <TableHead className="text-center">{copy.columns.push}</TableHead>
            <TableHead className="text-center">{copy.columns.email}</TableHead>
            <TableHead className="text-center">{copy.columns.sms}</TableHead>
            <TableHead>{copy.columns.recipients}</TableHead>
            <TableHead className="text-center">{copy.columns.status}</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {notificationEvents.map((event) => (
            <TableRow key={event.key}>
              <TableCell className="ps-5">
                <div className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${eventDotClassNames[event.key] ?? "bg-primary"}`}
                  />
                  <div>
                    <p className="text-sm font-bold text-primary">
                      {event.title}
                    </p>

                    <p className="mt-0.5 max-w-70 text-xs leading-5 text-text-secondary">
                      {event.description}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell className="text-center">
                <ChannelStatusCell enabled={event.channels.push} />
              </TableCell>

              <TableCell className="text-center">
                <ChannelStatusCell enabled={event.channels.email} />
              </TableCell>

              <TableCell className="text-center">
                <ChannelStatusCell enabled={event.channels.sms} />
              </TableCell>

              <TableCell>
                <p className="text-xs font-semibold text-primary">
                  {event.recipientsTitle}
                </p>

                <p className="mt-0.5 max-w-60 text-[11px] leading-4 text-text-secondary">
                  {event.recipientsDetail}
                </p>
              </TableCell>

              <TableCell className="text-center">
                <span className="rounded bg-status-active-bg px-2 py-1 text-[11px] font-semibold text-status-active-fg">
                  {event.status}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
};
