import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { PORTRAIT_SRC } from "../../data/profile";

const CentralLogo = ({ src, alt }: { src: string; alt: string }) => (
  <div className="portrait-disc relative h-32 w-32 overflow-hidden rounded-full md:h-36 md:w-36">
    <img
      src={src}
      alt={alt}
      className="h-full w-full scale-125 object-cover object-[50%_14%]"
    />
  </div>
);

function TextArc({ text, diameter = 260 }: { text: string; diameter?: number }) {
  const characters = text.split("");
  const radius = diameter / 2;
  const angleStep = 360 / characters.length;

  return (
    <div data-arc className="relative" style={{ width: diameter, height: diameter }}>
      {characters.map((char, index) => {
        const angle = angleStep * index;
        const charStyle: React.CSSProperties = {
          position: "absolute",
          height: `${radius}px`,
          transform: `rotate(${angle}deg)`,
          transformOrigin: "bottom center",
          top: 0,
          left: "50%",
          marginLeft: "-0.5em",
        };

        return (
          <div key={index} style={charStyle}>
            <span className="font-pixelated text-base font-bold text-paper/90 md:text-lg">{char}</span>
          </div>
        );
      })}
    </div>
  );
}

export type TextArcEffectProps = {
  text?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export function Component({
  text = " THANK YOU • FOR VISITING • ",
  imageSrc = PORTRAIT_SRC,
  imageAlt = "Portrait",
  className,
}: TextArcEffectProps) {
  const [diameter, setDiameter] = useState(300);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setDiameter(220);
      else setDiameter(300);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <motion.div
        className="pointer-events-none absolute"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        <TextArc text={text} diameter={diameter} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        whileHover={{ scale: 1.06, rotate: 3 }}
      >
        <CentralLogo src={imageSrc} alt={imageAlt} />
      </motion.div>
    </div>
  );
}

export default Component;
