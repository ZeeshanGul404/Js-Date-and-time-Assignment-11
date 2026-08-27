const date = new Date(2024, 3, 20 ,12, 45, 30);

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fullMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function getorder(number) {
    if (number > 3 && number < 21) return 'th';
    switch (number % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
    }
}

const dayName = days[date.getDay()];
const day = date.getDate();
const month = months[date.getMonth()];
const year = date.getFullYear();

const minutes = String(date.getMinutes()).padStart(2, '0');
const seconds = String(date.getSeconds()).padStart(2, '0');

const hour24 = String(date.getHours()).padStart(2, '0');

const ampm = date.getHours() >= 12 ? 'PM' : 'AM';
const hour12 = String(date.getHours() % 12 || 12).padStart(2, '0');