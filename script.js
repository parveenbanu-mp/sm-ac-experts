const BUSINESS_WHATSAPP = "916382210984";

const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const fields = form.querySelectorAll("input, select");

  const name = fields[0].value.trim();
  const phone = fields[1].value.trim();
  const address = fields[2].value.trim();
  const service = fields[3].value;
  const date = fields[4].value;

  const message = `New AC Service Booking

Customer: ${name}
Phone: ${phone}
Address: ${address}
Service: ${service}
Preferred Date: ${date}`;

  const url = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});
