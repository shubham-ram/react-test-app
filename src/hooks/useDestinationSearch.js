import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { searchDestinations } from "../services/destinationService";

/**
 * Custom hook to handle destination search logic.
 * Manages query state, results, loading, and request cancellation.
 */
const useDestinationSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [value, setValue] = useState('')

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const source = axios.CancelToken.source();
    setIsLoading(true);

    const fetchResults = async () => {
      try {
        const data = await searchDestinations(query, source);
        setResults(data);
        setShowDropdown(true);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error("Search failed:", err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchResults, 300);

    return () => {
      clearTimeout(debounceTimer);
      source.cancel("New search initiated");
    };
  }, [query]);

  const closeDropdown = useCallback(() => {
    setShowDropdown(false);
  }, []);

  const handleSelect = useCallback((destination) => {
    console.log("des >>", destination)
    setQuery('');
    setValue(destination.name)
    setResults([]);
    closeDropdown();
  }, []);



  return {
    query,
    setQuery,
    results,
    isLoading,
    showDropdown,
    handleSelect,
    closeDropdown,
    value
  };
};

export default useDestinationSearch;
