import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";

const HomePage = () => {
  const questions = [
    {
      number: "Question 1",
      title: "Search Destination",
      desc: "Build and debug a destination search component with dropdown suggestions, click-outside handling, and proper cleanup.",
      path: "/q1",
    },
    {
      number: "Question 2",
      title: "Travel Booking & Coupons",
      desc: "Book a trip, navigate to checkout, and implement the missing coupon feature — fetching, rendering, selecting, and applying discounts.",
      path: "/q2",
    },
  ];

  return (
    <div className={styles.hub}>
      <h1 className={styles.title}>🧪 React Debugging Lab</h1>
      <p className={styles.subtitle}>
        Choose a question to begin debugging
      </p>

      <div className={styles.grid}>
        {questions.map((q) => (
          <Link key={q.path} to={q.path} className={styles.card}>
            <span className={styles.cardNumber}>{q.number}</span>
            <span className={styles.cardTitle}>{q.title}</span>
            <span className={styles.cardDesc}>{q.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
