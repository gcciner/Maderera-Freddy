"use client";

import { useMedia } from "./MediaContext";

export function LiveHoursText({ className = "" }: { className?: string }) {
  const { media } = useMedia();
  return (
    <div className={className}>
      <p>{media.hours.weekdays}</p>
      <p>{media.hours.saturday}</p>
      {media.hours.sunday && <p>{media.hours.sunday}</p>}
    </div>
  );
}
