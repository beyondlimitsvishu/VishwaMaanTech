'use client';

import { useState, useEffect } from 'react';

export default function Sparkles() {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    const newPositions = Array.from({ length: 15 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
    }));
    setPositions(newPositions);
  }, []);

  return (
    <>
      {positions.map((pos, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-white rounded-full opacity-50"
          style={{
            top: pos.top,
            left: pos.left,
            animationDelay: pos.delay,
          }}
        ></div>
      ))}
    </>
  );
}
