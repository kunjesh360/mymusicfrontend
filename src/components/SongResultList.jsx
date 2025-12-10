import React from "react";
import { useRecoilValue } from "recoil";
import { searchResultsAtom } from "../store/atoms/song";
const API_URL = import.meta.env.VITE_API_URL;

const SongResultList = () => {
  const results = useRecoilValue(searchResultsAtom); // 🧠 Read from Recoil
const formatDuration = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${minutes}:${sec < 10 ? '0' + sec : sec}`;
};
  const handleAddToSpace = async (song) => {
    try {
      const res = await fetch(`${API_URL}/api/space/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ song }),
      });

      const data = await res.json();
      console.log("✅ Song added to space:", data);
    } catch (err) {
      console.error("❌ Failed to add song:", err);
    }
  };

  if (!results || results.length === 0) return null;

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-semibold text-green-500 mb-2">
        🎧 Search Results
      </h3>

      {results.map((song, index) => (
        <div
          key={index}
          className="bg-[#1e1e1e] p-4 rounded flex items-center justify-between hover:bg-[#2a2a2a] transition"
        >
          {/* Song Info */}
          <div className="flex items-center space-x-4">
            <img
              src={song.thumbnail || "https://via.placeholder.com/50"}
              alt={song.title}
              className="w-12 h-12 rounded object-cover"
            />
            <div>
              <p className="font-semibold">{song.title || "Unknown Title"}</p>
              <p className="text-sm text-gray-400">
                {formatDuration(song.length)}
              </p>
            </div>
          </div>

          {/* Add Button */}
          <button
            onClick={() => handleAddToSpace(song)}
            className="bg-green-500 hover:bg-green-600 text-black text-sm px-4 py-2 rounded font-semibold"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
};

export default SongResultList;
