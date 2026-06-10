import BookingForm from "../components/BookingForm";
import styles from "./Q2Page.module.css";

const Q2Page = () => {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>🏨 Q2 — Travel Booking</div>
        <h1 className={styles.title}>
          Book Your Dream{" "}
          <span className={styles.gradientText}>Getaway</span>
        </h1>
        <p className={styles.subtitle}>
          Choose your destination, pick your dates, and head to checkout.
          Complete the coupon feature to unlock discounts!
        </p>

        <div className={styles.formSection}>
          <BookingForm />
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureEmoji}>🏖️</span>
            <span>8 destinations</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureEmoji}>🎟️</span>
            <span>Coupon support</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureEmoji}>⚡</span>
            <span>Instant checkout</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Q2Page;
