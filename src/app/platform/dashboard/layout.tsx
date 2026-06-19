import { PlatformSubNav } from "@platform-kit/shell/PlatformSubNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PlatformSubNav />
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="grid grid-cols-1 gap-3">{children}</div>
      </div>
    </>
  );
}
