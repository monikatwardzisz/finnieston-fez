import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Who receives order/booking notifications. Set NOTIFICATION_EMAIL on Render.
// With Resend's test sender (onboarding@resend.dev) this must be the Resend account's own email.
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || "monika.twardzisz@gmail.com";

export async function sendOrderEmail(order: {
  id: number;
  customerName: string;
  phone: string;
  collectionTime: string;
  notes: string | null;
  total: number;
  items: {
    quantity: number;
    price: number;
    menuItem: {
      name: string;
    };
  }[];
}) {
  const itemsHtml = order.items
    .map(
      (item) => `
        <li>
          ${item.quantity} × ${item.menuItem.name}
          — £${(item.price * item.quantity).toFixed(2)}
        </li>
      `,
    )
    .join("");

  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: NOTIFICATION_EMAIL,
    subject: `New Collection Order #${order.id}`,
    html: `
      <h1>New Collection Order #${order.id}</h1>

      <h2>Customer</h2>

      <p>
        <strong>Name:</strong> ${order.customerName}<br>
        <strong>Phone:</strong> ${order.phone}<br>
        <strong>Collection:</strong> ${order.collectionTime}
      </p>

      <h2>Order</h2>

      <ul>
        ${itemsHtml}
      </ul>

      <h2>Total: £${order.total.toFixed(2)}</h2>

      <p>
        <strong>Payment:</strong> Pay at collection
      </p>

      ${
        order.notes
          ? `
            <h2>Notes</h2>
            <p>${order.notes}</p>
          `
          : ""
      }

      <hr>

      <p>Finnieston Fez Collection Order</p>
    `,
  });
}

export async function sendBookingEmail(booking: {
  name: string;
  surname: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  people: number;
}) {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: NOTIFICATION_EMAIL,
    subject: "New Booking Request — Finnieston Fez",
    html: `
      <h2>New Booking Request</h2>

      <h3>Customer Details</h3>

      <p>
        <strong>Name:</strong> ${booking.name} ${booking.surname}<br>
        <strong>Phone:</strong> ${booking.phone}<br>
        <strong>Email:</strong> ${booking.email}
      </p>

      <h3>Booking Details</h3>

      <p>
        <strong>Requested date:</strong> ${booking.date}<br>
        <strong>Requested time:</strong> ${booking.time}<br>
        <strong>Number of guests:</strong> ${booking.people}
      </p>

      <hr>

      <p>
        <strong>This is a booking request, not a confirmed booking.</strong>
      </p>

      <p>
        Please contact the customer to confirm the booking details.
      </p>

      <hr>

      <p>Finnieston Fez</p>
    `,
  });
}

