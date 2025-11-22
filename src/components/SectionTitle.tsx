type SectionTitleProps = {
  title: string;
  highlight?: string;
};

export function SectionTitle({ title, highlight }: SectionTitleProps) {
  return (
    <div className="flex items-center justify-between text-sm uppercase tracking-[0.35em] text-slate-400">
      <span>{title}</span>
      {highlight ? (
        <span className="rounded-full bg-slate-900/5 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-slate-500">
          {highlight}
        </span>
      ) : null}
    </div>
  );
}

