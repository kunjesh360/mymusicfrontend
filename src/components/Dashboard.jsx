import React, { useState } from "react";
import SongSearch from "./SongSerch";
import SongResultList from "./SongResultList";
// Placeholder imports (will create these components next)
// import SongResultList from "./SongResultList";
// import SpaceInfo from "./SpaceInfo";
// import SpaceSongList from "./SpaceSongList";

const MyMusicPage = () => {
  const [searchResults, setSearchResults] = useState([]); // Results from search
  const [spaceSongs, setSpaceSongs] = useState([]);       // Songs added to space
  const [spaceInfo, setSpaceInfo] = useState({            // Space metadata
    creator: "Unknown",
    members: 0,
    songCount: 0,
  });

  // Handle song selection from search
  const handleSongSelected = (songList) => {
    setSearchResults(songList); // Expecting array of songs
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row">
      
      {/* Left Section */}
      <div className="w-full lg:w-2/3 p-6">
        <SongSearch  />
        <SongResultList/>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/3 p-6 border-l border-gray-800">
        {/* <SpaceInfo info={spaceInfo} />
        <SpaceSongList songs={spaceSongs} /> */}
      </div>

    </div>
  );
};

export default MyMusicPage;
