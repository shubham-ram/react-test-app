import { useRef, useEffect } from "react";
import useDestinationSearch from "../../hooks/useDestinationSearch";
import styles from "./SearchBar.module.css";

const SearchIcon = () => (
    <svg
        className={styles.icon}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

const LoadingSpinner = () => (
    <svg
        className={styles.icon}
        style={{ animation: "spin 1s linear infinite" }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
    >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
);

const SearchBar = () => {
    const wrapperRef = useRef(null);
    const {
        query,
        setQuery,
        results,
        isLoading,
        showDropdown,
        handleSelect,
        closeDropdown,
        value
    } = useDestinationSearch();

    // Close dropdown when clicking outside the search bar
    useEffect(() => {
        const handleClickOutside = (event) => {

            if (wrapperRef.current && wrapperRef.current.contains(event.target)) {
                console.log("in wrapper")
            } else {
                closeDropdown();
            }

        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [closeDropdown]);

    return (
        <div className={styles.wrapper} ref={wrapperRef}>
            <p>{value}</p>
            <div className={styles.inputWrapper}>
                {isLoading ? <LoadingSpinner /> : <SearchIcon />}
                <input
                    id="destination-search"
                    className={styles.input}
                    type="text"
                    placeholder="Where do you want to go?"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoComplete="off"
                />
            </div>

            {showDropdown && (
                <div className={styles.dropdown} >
                    {results.length > 0 ? (
                        <>
                            <div className={styles.dropdownHeader}>Suggestions</div>
                            {results.map((destination) => (
                                <div
                                    key={destination.id}
                                    className={styles.dropdownItem}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelect(destination)
                                    }}
                                >
                                    <div className={styles.dropdownIcon}>
                                        {destination.emoji}
                                    </div>
                                    <div className={styles.dropdownInfo}>
                                        <span className={styles.dropdownName}>
                                            {destination.name}
                                        </span>
                                        <span className={styles.dropdownCountry}>
                                            {destination.country}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        <div className={styles.noResults}>
                            No destinations found for "{query}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
