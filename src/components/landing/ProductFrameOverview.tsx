"use client";

import DashboardPage from "@platform-kit/dashboard/pages/DashboardPage";
import { ROUTES } from "@platform-kit/config/routes";
import { PlatformShell } from "@platform-kit/shell/PlatformShell";
import { PlatformSubNav } from "@platform-kit/shell/PlatformSubNav";
import "./platform-frame.css";

export function ProductFrameOverview() {
  return (
    <div className="platform-frame-root dark h-full min-h-0">
      <PlatformShell
        className="platform-frame-shell h-full min-h-0"
        defaultDark
        isolateTheme
        preview
        pathnameOverride={ROUTES.DASHBOARD}
      >
        <PlatformSubNav pathnameOverride={ROUTES.DASHBOARD} preview />
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-1 gap-3">
            <DashboardPage />
          </div>
        </div>
      </PlatformShell>
    </div>
  );
}
