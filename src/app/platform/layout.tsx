import { PlatformShell } from "@platform-kit/shell/PlatformShell";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen">
      <PlatformShell defaultDark isolateTheme>
        {children}
      </PlatformShell>
    </div>
  );
}
