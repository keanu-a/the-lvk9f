import { icsFile } from "@/lib/event-calendar";
import { buildDate, events } from "@/lib/events";
import { siteUrl } from "@/lib/site-url";

// One "Add to calendar" file per event (Apple Calendar, Outlook, others),
// written at build time. There's no page at /events/<id>: events live on
// /events, and these files are the only thing under this segment.

export function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/events/[id]/event.ics">,
) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) return new Response("Event not found", { status: 404 });

  const body = icsFile(event, {
    pageUrl: `${siteUrl}/events#${event.id}`,
    uidDomain: new URL(siteUrl).hostname,
    stamp: buildDate(),
  });

  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.id}.ics"`,
    },
  });
}
