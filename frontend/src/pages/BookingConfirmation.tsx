import { Link, useLocation } from "react-router-dom";
import "./BookingConfirmation.css";

function BookingConfirmation() {
  const location = useLocation();

  const name = location.state?.name;

  return (
    <main className="booking-confirmation-page">
      <section className="booking-confirmation-card">
        <p className="booking-confirmation-eyebrow">FINNIESTON FEZ</p>

        <div className="booking-confirmation-icon">✓</div>

        <h1>Booking Request Sent!</h1>

        <p className="booking-confirmation-message">
          {name ? `Thank you, ${name}!` : "Thank you!"}
        </p>

        <p>
          Your booking request has been sent successfully. Please note that
          your table is <strong>not confirmed yet</strong>.
        </p>

        <p>
          Our team will review your request and confirm your booking within
          24 hours by email or phone.
        </p>

        <Link to="/" className="booking-confirmation-button">
          Back to Home
        </Link>
      </section>
    </main>
  );
}

export default BookingConfirmation;
