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
  const [selectedDestination, setSelectedDestination] = useState(null);

  useEffect(() => {
    if (selectedDestination && query === selectedDestination.name) {
      return;
    }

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
  }, [query, selectedDestination]);

  const closeDropdown = useCallback(() => {
    setShowDropdown(false);
  }, []);

  const handleSelect = useCallback((destination) => {
    setQuery(destination.name);
    setSelectedDestination(destination);
    setResults([]);
    setShowDropdown(false);
  }, []);

  const handleQueryChange = useCallback((value) => {
    setQuery(value);
    setSelectedDestination(null);
  }, []);

  return {
    query,
    setQuery: handleQueryChange,
    results,
    isLoading,
    showDropdown,
    handleSelect,
    closeDropdown,
    selectedDestination
  };
};

export default useDestinationSearch;
