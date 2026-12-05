function createCalendar(year, month) {
  const table = document.createElement("table");
  const headerRow = document.createElement("tr");
  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  for (const dayName of weekdays) {
    const th = document.createElement("th");
    th.textContent = dayName;
    headerRow.appendChild(th);
  }
  table.appendChild(headerRow);
  const firstDay = new Date(year, month - 1, 1);
  const startDayIndex = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  let row = document.createElement("tr");
  for (let i = 0; i < startDayIndex; i++) {
    const emptyTd = document.createElement("td");
    row.appendChild(emptyTd);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const td = document.createElement("td");
    td.textContent = day;
    row.appendChild(td);
    if (((startDayIndex + day - 1) % 7) === 6) {
      table.appendChild(row);
      row = document.createElement("tr");
    }
  }
  if (row.children.length > 0) {
    while (row.children.length < 7) {
      const emptyTd = document.createElement("td");
      row.appendChild(emptyTd);
    }
    table.appendChild(row);
  }
  document.body.appendChild(table);
}
createCalendar(2012, 9);