export default function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-signal" />
      <span
        className={`font-mono text-[0.7rem] uppercase tracking-widest2 ${
          dark ? "text-signal-light" : "text-signal"
        }`}
      >
        {children}
      </span>
    </div>
  );
}
