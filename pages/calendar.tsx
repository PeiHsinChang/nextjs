import dynamic from "next/dynamic";
import Head from "next/head";
import styles from "./calendar.module.scss";

function MonthCalendar() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const leadingDays = new Date(year, month, 1).getDay();
  const monthLength = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((leadingDays + monthLength) / 7);

  return (
    <table className={styles.calendar}>
      <caption>{year} 年 {month + 1} 月</caption>
      <thead><tr>{Array.from("日一二三四五六", day => <th scope="col" key={day}>{day}</th>)}</tr></thead>
      <tbody>
        {Array.from({ length: weeks }, (_, week) => (
          <tr key={week}>
            {Array.from({ length: 7 }, (_, weekday) => {
              const date = new Date(year, month, week * 7 + weekday + 1 - leadingDays);
              const isToday = date.toDateString() === today.toDateString();
              return (
                <td key={weekday} aria-current={isToday ? "date" : undefined}
                  className={date.getMonth() === month ? undefined : styles.adjacent}>
                  {date.getDate()}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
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
