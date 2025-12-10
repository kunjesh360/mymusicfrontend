import React, { useState, useCallback, useRef, useEffect } from "react";
import axios from "axios";
import { debounce } from "lodash";
import {  useSetRecoilState } from "recoil";
import { searchResultsAtom } from "../store/atoms/song";
  

const API_URL = import.meta.env.VITE_API_URL;
console.log("api ",API_URL);

const SongSearch = () => {

    
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const setSearchResults = useSetRecoilState(searchResultsAtom);
  const suggestionRef = useRef(null);
  const inputRef = useRef(null);

  // Debounced fetch for suggestions
  const fetchSuggestions = async (value) => {
    if (value.length < 2) {
      setSuggestions([]);
      setSelectedIndex(-1);
      return;
    }

    try {
      const res = await axios.get(`${API_URL}/api/song/search?q=${value}`);
      setSuggestions(res.data.suggestions || []);
      setSelectedIndex(-1);
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    }
  };

  const debouncedFetch = useCallback(debounce(fetchSuggestions, 300), []);

  // Input handler
  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    debouncedFetch(val);
  };

  const handleSelect = async (song) => {
    setQuery(song);
    setSuggestions([]);
    try {
      const res = await axios.post(`${API_URL}/api/song/addsong`, {
        query: song,
      });
      console.log("song response===",res.data.data);
      
       setSearchResults(res.data.data);
    } catch (err) {
      console.error("Error selecting song:", err);
    }
  };

  const handleKeyDown = async (e) => {
    if (suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Enter") {
      const selected = selectedIndex >= 0 ? suggestions[selectedIndex] : query;
      await handleSelect(selected);
    }
  };

  const handleClickOutside = (event) => {
    if (
      suggestionRef.current &&
      !suggestionRef.current.contains(event.target) &&
      inputRef.current &&
      !inputRef.current.contains(event.target)
    ) {
      setSuggestions([]);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, { capture: true });
    return () => {
      document.removeEventListener("click", handleClickOutside, { capture: true });
    };
  }, []);

  return (
    <div className="w-full mb-6 relative">
      <input
        ref={inputRef}
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Search for a song..."
        className="w-full p-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      {suggestions.length > 0 && (
        <ul
          ref={suggestionRef}
          className="absolute z-10 w-full mt-2 bg-[#1e1e1e] border border-gray-700 rounded shadow-md max-h-64 overflow-y-auto"
        >
          {suggestions.map((s, index) => (
            <li
              key={index}
              onClick={() => handleSelect(s)}
              className={`p-3 cursor-pointer transition ${
                selectedIndex === index
                  ? "bg-green-600 text-black"
                  : "hover:bg-gray-700"
              }`}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SongSearch;
