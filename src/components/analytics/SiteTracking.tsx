"use client";

import type { ReactElement } from "react";
import { DeferredGoogleAnalytics } from "@/components/analytics/DeferredGoogleAnalytics";
import { PostHogProvider } from "@/components/analytics/PostHogProvider";
import { TrackingListeners } from "@/components/analytics/TrackingListeners";
import { ConsentBanner } from "@/components/consent/ConsentBanner";

/** The consent bar and every analytics loader, mounted once per page. */
export function SiteTracking(): ReactElement {
  return (
    <>
      <ConsentBanner />
      <DeferredGoogleAnalytics />
      <PostHogProvider />
      <TrackingListeners />
    </>
  );
}
