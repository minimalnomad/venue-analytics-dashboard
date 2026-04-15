import type { HourlyHeatmapData } from "../../utils/chartData";
import Card from "../ui/Card";
import Skeleton from "../ui/Skeleton";

interface PeakHoursHeatmapProps {
  data: HourlyHeatmapData[];
  loading?: boolean;
}

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOUR_LABELS = [
  "6a",
  "7a",
  "8a",
  "9a",
  "10a",
  "11a",
  "12p",
  "1p",
  "2p",
  "3p",
  "4p",
  "5p",
  "6p",
  "7p",
  "8p",
  "9p",
  "10p",
  "11p",
];
const VISIBLE_HOURS = [
  6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
];

function getColor(value: number, maxValue: number): string {
  if (maxValue === 0 || value === 0) return "var(--color-bg-secondary)";
  const intensity = value / maxValue;

  if (intensity < 0.2) return "rgba(245, 158, 11, 0.1)";
  if (intensity < 0.4) return "rgba(245, 158, 11, 0.25)";
  if (intensity < 0.6) return "rgba(245, 158, 11, 0.45)";
  if (intensity < 0.8) return "rgba(245, 158, 11, 0.65)";
  return "rgba(245, 158, 11, 0.9)";
}

export default function PeakHoursHeatmap({
  data,
  loading = false,
}: PeakHoursHeatmapProps) {
  if (loading) {
    return (
      <Card padding="lg">
        <Skeleton width="120px" height="20px" className="mb-4" />
        <Skeleton width="100%" height="220px" />
      </Card>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <Card padding="lg">
      <p
        className="text-sm font-medium mb-4"
        style={{ color: "var(--color-text-primary)" }}
      >
        Peak Hours
      </p>

      <div className="overflow-x-auto">
        <div className="min-w-[500px]">
          {/* Hour labels */}
          <div className="flex mb-1" style={{ paddingLeft: "40px" }}>
            {HOUR_LABELS.map((label, i) => (
              <div
                key={i}
                className="flex-1 text-center"
                style={{
                  fontSize: "10px",
                  color: "var(--color-text-tertiary)",
                }}
              >
                {i % 2 === 0 ? label : ""}
              </div>
            ))}
          </div>

          {/* Grid rows */}
          {DAY_LABELS.map((dayLabel, dayIndex) => (
            <div key={dayIndex} className="flex items-center mb-1">
              {/* Day label */}
              <div
                className="w-10 text-right pr-2 shrink-0"
                style={{
                  fontSize: "11px",
                  color: "var(--color-text-secondary)",
                }}
              >
                {dayLabel}
              </div>

              {/* Hour cells */}
              <div className="flex flex-1 gap-0.5">
                {VISIBLE_HOURS.map((hour) => {
                  const cell = data.find(
                    (d) => d.day === dayIndex && d.hour === hour,
                  );
                  const value = cell?.value || 0;

                  return (
                    <div
                      key={hour}
                      className="flex-1 rounded-sm transition-colors duration-150"
                      style={{
                        backgroundColor: getColor(value, maxValue),
                        aspectRatio: "1",
                        minHeight: "20px",
                      }}
                      title={`${dayLabel} ${hour}:00 — ${value} orders`}
                    />
                  );
                })}
              </div>
            </div>
          ))}

          {/* Legend */}
          <div
            className="flex items-center justify-end gap-1 mt-3"
            style={{ fontSize: "10px", color: "var(--color-text-tertiary)" }}
          >
            <span>Less</span>
            {[0.1, 0.25, 0.45, 0.65, 0.9].map((opacity, i) => (
              <div
                key={i}
                className="rounded-sm"
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: `rgba(245, 158, 11, ${opacity})`,
                }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
