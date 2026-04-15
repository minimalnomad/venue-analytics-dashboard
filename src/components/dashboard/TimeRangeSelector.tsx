interface TimeRangeSelectorProps {
  value: number;
  onChange: (days: number) => void;
}

const OPTIONS = [
  { label: "7D", value: 7 },
  { label: "30D", value: 30 },
  { label: "90D", value: 90 },
];

export default function TimeRangeSelector({
  value,
  onChange,
}: TimeRangeSelectorProps) {
  return (
    <div
      className="inline-flex rounded-lg p-1"
      style={{ backgroundColor: "var(--color-bg-secondary)" }}
    >
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className="px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150"
          style={{
            backgroundColor:
              value === option.value
                ? "var(--color-bg-elevated)"
                : "transparent",
            color:
              value === option.value
                ? "var(--color-text-primary)"
                : "var(--color-text-tertiary)",
            boxShadow: value === option.value ? "var(--shadow-sm)" : "none",
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
