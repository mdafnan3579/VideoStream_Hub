"use client";
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import VideoGrid from "./components/VideoGrid";

export default function Home() {
  const videoData = [
    {
      id: "sDrd9rzLIRM",
      title: "React Tutorial for Beginners",
      description:
        "Thunderbolts* is an upcoming American superhero film based on the Marvel Comics team Thunderbolts. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is intended to be the 36th film in the Marvel Cinematic Universe.",
      thumbnail:
        "https://i.ytimg.com/vi/v-94Snw-H4o/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAlm78be2GpG8BW-4PUnBmxWcN5cg",
      channel: "Marvel Entertainment",
      views: "9.3M",
      uploadedAt: "2 hours ago",
    },
   
    {
      id: "A5_OCuXZaao",
      title: "Squid Game: Season 2 | Special Teaser | Netflix",
      description:
        "Three years after winning Squid Game, Player 456 gave up going to the states and comes back with a new resolution in his mind. Gi-hun once again dives into the mysterious survival game, starting another life-or-death game with new participants gathered to win the prize of 45.6 billion won. Director Hwang Dong-hyuk, who made history at the 74th Primetime Emmys® becoming the first Asian to win Outstanding Directing for a Drama Series, once again helms the series as director, writer, and producer. Lee Jung-jae, Lee Byung-hun, Wi Ha-jun, and Gong Yoo reprise their roles from Season 1 with an impeccable list of new cast members including Yim Si-wan, Kang Ha-neul, Park Gyu-young, Lee Jin-uk, Park Sung-hoon, Yang Dong-geun, Kang Ae-sim, Lee David, Choi Seung-hyun, Roh Jae-won, Jo Yu-ri, and Won Ji-an rounding out the ensemble of colorful characters in the new season.",
      thumbnail:
        "https://i.ytimg.com/vi/1GqzyjUbT4c/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBraKNA5LjNBXKnSFWGqFLDYMGKBQ",
      channel: "Netflix",
      views: "9.3M",
      uploadedAt: "2 hours ago",
    },
    
    {
      id: "K5KAc5CoCuk",
      title: "Indila - Dernière Danse (Clip Officiel)",
      description: "A famous song with billions of views.",
      thumbnail: "https://i.ytimg.com/vi/K5KAc5CoCuk/maxresdefault.jpg",
      channel: "Indila",
      views: "1.1B",
      uploadedAt: "10 years ago",
    },
    {
      id: "V1Pl8CzNzCw",
      title: "Billie Eilish, Khalid - lovely",
      description: "Directed by Matty Peacock and Taylor Cohen",
      thumbnail: "https://i.ytimg.com/vi/V1Pl8CzNzCw/maxresdefault.jpg",
      channel: "Billie Eilish",
      views: "2.1B",
      uploadedAt: "6 years ago",
    },
    {
      id: "awkkyBH2zEo",
      title: "LISA - 'LALISA' M/V",
      description: "내 뒷모습만 봐도 알잖아",
      thumbnail: "https://i.ytimg.com/vi/awkkyBH2zEo/maxresdefault.jpg",
      channel: "BLACKPINK",
      views: "720M",
      uploadedAt: "3 years ago",
    },
    {
      id: "5dWeeUIZFgA",
      title: "Khaled - C'Est La Vie",
      description: "Khaled",
      thumbnail: "https://i.ytimg.com/vi/5dWeeUIZFgA/sddefault.jpg",
      channel: "Khaled",
      views: "462M",
      uploadedAt: "12 years ago",
    },
  ];

  const [videos, setVideos] = useState(videoData);
  const [searchResults, setSearchResults] = useState(videos);

  const handleSearch = (query) => {
    const results = videos.filter((video) =>
      video.title.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  return <>
    <div>
      <div className="container mx-auto p-4">
        <SearchBar handleSearch={handleSearch}/>
        <VideoGrid videos={searchResults}/>
      </div>
    </div>
  </>;
}
