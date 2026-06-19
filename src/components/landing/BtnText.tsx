export function BtnText({ children }: { children: React.ReactNode }) {
  return (
    <span className="btn-text">
      <span className="btn-text-face btn-text-face--front">{children}</span>
      <span className="btn-text-face btn-text-face--back" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
