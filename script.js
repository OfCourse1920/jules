const monthNameEl = document.getElementById("month-name");
const yearEl = document.getElementById("year");
const daysEl = document.querySelector(".days");

const date = new Date();

const renderCalendar = () => {
    const month = date.getMonth();
    const year = date.getFullYear();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const lastDateOfMonth = new Date(year, month + 1, 0).getDate();
    const lastDayOfPrevMonth = new Date(year, month, 0).getDate();

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    monthNameEl.innerText = months[month];
    yearEl.innerText = year;

    let days = "";

    for (let i = firstDayOfMonth; i > 0; i--) {
        days += `<div class="prev-date">${lastDayOfPrevMonth - i + 1}</div>`;
    }

    for (let i = 1; i <= lastDateOfMonth; i++) {
        if (
            i === new Date().getDate() &&
            date.getMonth() === new Date().getMonth() &&
            date.getFullYear() === new Date().getFullYear()
        ) {
            days += `<div class="today">${i}</div>`;
        } else {
            days += `<div>${i}</div>`;
        }
    }

    const lastDayOfMonth = new Date(year, month, lastDateOfMonth).getDay();
    const nextDays = 7 - lastDayOfMonth - 1;

    for (let i = 1; i <= nextDays; i++) {
        days += `<div class="next-date">${i}</div>`;
    }

    daysEl.innerHTML = days;
};

renderCalendar();
