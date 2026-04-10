"use client";
import { useState } from "react";
import Image from "next/image";

const Dots = () => {
  // Array med unikke billeder
  const images = ["/mint.png", "/navy.png", "/ocean.png"];

  // State til det store billede
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>
      {/* Stort billede */}
      <div className="image-wrapper">
        <Image src={selectedImage} width={500} height={500} alt={`Valgt billede: ${selectedImage}`} />
      </div>

      {/* Små billeder / thumbnails */}
      <div className="img-container" style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        {images.map((img, index) => (
          <div key={index} style={{ cursor: "pointer", border: selectedImage === img ? "1px solid white" : "none" }} onClick={() => setSelectedImage(img)}>
            <Image src={img} width={100} height={100} alt={`Thumbnail ${img}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dots;
