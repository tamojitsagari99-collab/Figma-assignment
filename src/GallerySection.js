import { useState } from "react";

export default function GallerySection() {
  const [images, setImages] = useState([
    "https://picsum.photos/300?1",
    "https://picsum.photos/300?2",
    "https://picsum.photos/300?3",
  ]);

  function addImage() {
    const newUrl = `https://picsum.photos/300?random=${Date.now()}`;
    setImages((prev) => [...prev, newUrl]);
  }

  function prev() {
    // optional small behavior — rotate last image to front
    setImages((prev) => {
      if (prev.length <= 1) return prev;
      const arr = [...prev];
      arr.unshift(arr.pop());
      return arr;
    });
  }

  function next() {
    setImages((prev) => {
      if (prev.length <= 1) return prev;
      const arr = [...prev];
      arr.push(arr.shift());
      return arr;
    });
  }

  return (
    <div className="bg-[#1e2933] rounded-2xl shadow-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Gallery</h3>
        <div className="flex items-center gap-3">
          <button onClick={addImage} className="px-3 py-1 rounded-lg bg-[#0f1720]">
            + ADD IMAGE
          </button>
          <div className="flex gap-2">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-[#111827]">◀</button>
            <button onClick={next} className="w-10 h-10 rounded-full bg-[#111827]">▶</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {images.map((src, i) => (
          <div key={i} className="w-full h-36 rounded-xl overflow-hidden bg-gray-700">
            <img src={src} alt={`gallery-${i}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
