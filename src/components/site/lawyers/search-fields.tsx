import { ExpandMoreIcon } from "../../icons";

// Fields of the hero search bars (homepage and Find a Lawyer): a label over a native <select> (or a text input) styled as
// part of the bar. Native so the long city list keeps type-to-find and works with every assistive technology.

const selectClass = "w-full cursor-pointer appearance-none truncate rounded bg-transparent pr-6 text-[12px] text-muted outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-wait";

/** Free-text field (the API's `q`: matched against names, practice areas and profiles; 100 characters max). */
export function TextField({ icon, label, name, placeholder, value, className = "flex-1" }: { icon: React.ReactNode; label: string; name: string; placeholder: string; value?: string; className?: string }) {
  return (
    <label className={`flex min-w-0 items-center gap-3 ${className}`}>
      {icon}
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[13px] font-bold whitespace-nowrap text-ink">{label}</span>
        <input type="search" name={name} defaultValue={value} maxLength={100} placeholder={placeholder} className="w-full bg-transparent text-[12px] text-ink outline-none placeholder:text-muted" />
      </span>
    </label>
  );
}

export function SelectField({
  icon,
  label,
  name,
  placeholder,
  options,
  value,
  disabled,
  className = "flex-1",
}: {
  icon: React.ReactNode;
  label: string;
  name: string;
  placeholder: string;
  options: string[];
  value?: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <label className={`flex min-w-0 items-center gap-3 ${className}`}>
      {icon}
      <span className="relative min-w-0 flex-1">
        <span className="block font-heading text-[13px] font-bold whitespace-nowrap text-ink">{label}</span>
        <select name={name} defaultValue={value ?? ""} disabled={disabled} className={selectClass}>
          <option value="">{placeholder}</option>
          {/* A value from the URL that is no longer offered stays selected rather than silently switching to "All". */}
          {value && !options.includes(value) && <option value={value}>{value}</option>}
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <ExpandMoreIcon size={18} className="pointer-events-none absolute right-0 bottom-0 text-muted" />
      </span>
    </label>
  );
}

/** The rest of the search, carried by a form that edits only some of it. */
export function HiddenFields({ entries }: { entries: [string, string][] }) {
  return entries.map(([name, value], i) => <input key={`${name}-${i}`} type="hidden" name={name} value={value} />);
}
