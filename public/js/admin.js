const bookingTable = document.getElementById("bookingTable");
const refreshBtn = document.getElementById("refreshBookings");

async function loadBookings() {
  bookingTable.innerHTML = `<tr><td colspan="7">Loading bookings...</td></tr>`;

  try {
    const response = await fetch("/bookings");
    const bookings = await response.json();

    if (!bookings.length) {
      bookingTable.innerHTML = `<tr><td colspan="7">No bookings yet.</td></tr>`;
      return;
    }

    bookingTable.innerHTML = bookings
      .slice()
      .reverse()
      .map(booking => `
        <tr>
          <td>${booking.name}</td>
          <td>
            ${booking.email}<br>
            ${booking.phone}
          </td>
          <td>${booking.guests}</td>
          <td>${booking.date}</td>
          <td>${booking.time}</td>
          <td>${booking.occasion}</td>
          <td>${booking.status}</td>
        </tr>
      `)
      .join("");
  } catch (error) {
    bookingTable.innerHTML = `<tr><td colspan="7">Unable to load bookings.</td></tr>`;
  }
}

refreshBtn.addEventListener("click", loadBookings);
loadBookings();
