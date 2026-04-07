import { isSameDay, isWithinInterval } from "date-fns";
import clsx from "clsx";

interface DayProps {
  day: Date;
  startDate: Date | null;
  endDate: Date | null;
  onClick: (day: Date) => void;
}

export default function Day({
  day,
  startDate,
  endDate,
  onClick,
}: DayProps) {
  const isStart = startDate && isSameDay(day, startDate);
  const isEnd = endDate && isSameDay(day, endDate);

  const inRange =
    startDate &&
    endDate &&
    isWithinInterval(day, { start: startDate, end: endDate });

  return (
    <div
      className={clsx("day", {
        selected: isStart || isEnd,
        "in-range": inRange,
      })}
      onClick={() => onClick(day)}
    >
      {day.getDate()}
    </div>
  );
}