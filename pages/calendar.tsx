import { useState } from "react";
import dynamic from "next/dynamic";
import Head from "next/head";
import styles from "./calendar.module.scss";

function MonthCalendar() {
  const today = new Date();
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();

  function changeMonth(offset: number) {
    setVisibleMonth(current => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  const leadingDays = new Date(year, month, 1).getDay();
  const monthLength = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((leadingDays + monthLength) / 7);

  const firstCellDay = 1 - leadingDays;
  const todayLabel = today.toDateString();

  function renderWeek(week: number) {
    return (
      <tr key={week}>
        {Array.from({ length: 7 }, (_, weekday) => {
          const offset = week * 7 + weekday;
          const date = new Date(year, month, firstCellDay + offset);
          const isToday = date.toDateString() === todayLabel;
          const isAdjacentMonth = date.getMonth() !== month;

          return (
            <td
              key={weekday}
              aria-current={isToday ? "date" : undefined}
              className={isAdjacentMonth ? styles.adjacent : undefined}
            >
              {date.getDate()}
            </td>
          );
        })}
      </tr>
    );
  }

  return (
    <table className={styles.calendar}>
      <caption>
        <div className={styles.controls}>
          <button type="button" onClick={() => changeMonth(-1)}>上個月</button>
          <span aria-live="polite" aria-atomic="true">{year} 年 {month + 1} 月</span>
          <button type="button" onClick={() => changeMonth(1)}>下個月</button>
        </div>
      </caption>
      <thead><tr>{Array.from("日一二三四五六", day => <th scope="col" key={day}>{day}</th>)}</tr></thead>
      <tbody>{Array.from({ length: weeks }, (_, week) => renderWeek(week))}</tbody>
    </table>
  );
}

const LocalCalendar = dynamic(() => Promise.resolve(MonthCalendar), { ssr: false });

export default function CalendarPage() {
  return (
    <main className={styles.page}>
      <Head><title>月曆</title></Head>
      <h1>月曆</h1>
      <LocalCalendar />
    </main>
  );
}
