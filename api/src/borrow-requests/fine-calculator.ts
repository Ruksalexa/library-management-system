
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  const dueDay = Date.UTC(
    due.getFullYear(),
    due.getMonth(),
    due.getDate(),
  );

  const returnDay = Date.UTC(
    returned.getFullYear(),
    returned.getMonth(),
    returned.getDate(),
  );

  const daysLate = Math.max(
    0,
    Math.ceil((returnDay - dueDay) / millisecondsPerDay),
  );

  return daysLate * ratePerDay;
}
