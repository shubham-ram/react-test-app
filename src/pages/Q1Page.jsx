import SearchBar from "../components/SearchBar";
import { getPopularDestinations } from "../services/destinationService";
import styles from "./Q1Page.module.css";

const popularDestinations = getPopularDestinations();

const CheckIcon = () => (
  <svg
    className={styles.featureIcon}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const Q1Page = () => {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>✈️ Q1 — Search Destination</div>
        <h1 className={styles.title}>
          Discover Your Next{" "}
          <span className={styles.gradientText}>Adventure</span>
        </h1>
        <p className={styles.subtitle}>
          Search from hundreds of breathtaking destinations around the world.
          Type a city or country to get started.
        </p>

        <div className={styles.searchSection}>
          <SearchBar />
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <CheckIcon />
            <span>Real-time suggestions</span>
          </div>
          <div className={styles.feature}>
            <CheckIcon />
            <span>20+ destinations</span>
          </div>
          <div className={styles.feature}>
            <CheckIcon />
            <span>Instant search</span>
          </div>
        </div>
      </section>

      <section className={styles.destinations}>
        <h2 className={styles.destinationsTitle}>
          Popular Destinations
        </h2>
        <div className={styles.destinationsGrid}>
          {popularDestinations.map((dest) => (
            <div key={dest.id} className={styles.card}>
              <div
                className={styles.cardImage}
                style={{
                  background: `linear-gradient(135deg, rgba(99,102,241,0.3), rgba(6,182,212,0.2))`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2.5rem",
                }}
              >
                {dest.emoji}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardName}>{dest.name}</h3>
                <p className={styles.cardCountry}>{dest.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Q1Page;
