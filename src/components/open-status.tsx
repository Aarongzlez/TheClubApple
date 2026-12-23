"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { clubStatus } from "@/lib/hours";

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 30_000);
  return () => clearInterval(timer);
};
const snapshot = () => {
  const { open, detail } = clubStatus(new Date());
  return `${open ? "1" : "0"}${detail}`;
};

export function OpenStatus({ onNavigate }: { onNavigate?: () => void }) {
  const status = useSyncExternalStore(subscribe, snapshot, () => null);
  if (status === null) {
    return (
      <Link className="status" href="/visit" onClick={onNavigate}>
        See today&rsquo;s hours
      </Link>
    );
  }
  const open = status[0] === "1";
  return (
    <Link className="status" href="/visit" onClick={onNavigate} data-open={open}>
      <span className="status-dot" aria-hidden="true" />
      <span>
        <strong>{open ? "Open now" : "Closed"}</strong> {status.slice(1)}
      </span>
    </Link>
  );
}
