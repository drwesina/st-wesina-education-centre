// Turns the enquiry form into a ready-to-send email in the visitor's own email app.
// Nothing is sent to, or stored by, this website.
const form = document.querySelector("#enquiry");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const address = form.getAttribute("action").replace("mailto:", "");
  const subject = `Enquiry: ${data.get("subject")}`;
  const body = `${data.get("body")}\n\nFrom: ${data.get("name")}\nPhone: ${data.get("phone") || "not given"}`;

  window.location.href =
    `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.querySelector("#enquiry-status").textContent =
    `Your email app should now be open with the message ready to send. If nothing opened, write to ${address} or call us.`;
});
