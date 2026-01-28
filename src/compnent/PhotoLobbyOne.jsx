import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import LobbyOne from "../assets/LobbyOne/LobbyOne.jpg";
import LobbyTwo from "../assets/LobbyOne/LobbyTwo.jpg";
import LobbyThree from "../assets/LobbyOne/LobbyThree.jpg";
import LobbyFour from "../assets/LobbyOne/LobbyFour.jpg";
import LobbyFive from "../assets/LobbyOne/LobbyFive.jpg";

const images = [
  LobbyOne,
  LobbyTwo,
  LobbyThree,
  LobbyFour,
  LobbyFive,
];

export default function PhotoLobbyOne() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 my-15">
      {/* BIG IMAGE */}
      <div className="relative w-3/4 h-[450px] overflow-hidden rounded-lg mx-auto">
        <img
          src={images[currentIndex]}
          alt="Main"
          className="w-full h-full object-cover"
        />

        {/* LEFT */}
        <button
          onClick={() =>
            setCurrentIndex(
              currentIndex === 0 ? images.length - 1 : currentIndex - 1
            )
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 
                     bg-blue-800 text-white p-3 rounded-full z-10"
        >
          <FaChevronLeft />
        </button>

        {/* RIGHT */}
        <button
          onClick={() =>
            setCurrentIndex(
              currentIndex === images.length - 1 ? 0 : currentIndex + 1
            )
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 
                     bg-blue-800 text-white p-3 rounded-full z-10"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* THUMBNAILS (FORCED SIZE) */}
      <div className="mt-6 flex justify-center gap-6 flex-wrap" style={{ gap: '2rem' }}>
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => setCurrentIndex(index)}
            alt={`Thumbnail ${index + 1}`}
            className={`
              cursor-pointer rounded object-cover
              ${currentIndex === index ? "ring-2 ring-blue-600" : ""}
            `}
            style={{
              width: '96px',
              height: '64px',
              minWidth: '96px',
              minHeight: '64px',
              maxWidth: '96px',
              maxHeight: '64px',
              flexShrink: 0,
              margin: '0 0.0125rem'
            }}
          />
        ))}
      </div>
    </div>
  );
}
