import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface SpinningWheelProps {
  choices: string[];
}

const colors = [
  { bg: "#3B82F6", text: "#FFFFFF" }, // Blue
  { bg: "#14B8A6", text: "#FFFFFF" }, // Teal
  { bg: "#F97316", text: "#FFFFFF" }, // Orange
  { bg: "#60A5FA", text: "#FFFFFF" }, // Light Blue
  { bg: "#2DD4BF", text: "#FFFFFF" }, // Light Teal
];

export function SpinningWheel({ choices }: SpinningWheelProps) {
  const [rotation, setRotation] = useState(0);
  
  useEffect(() => {
    // Start spinning immediately
    const spinRotations = 8; // Number of full rotations
    const randomOffset = Math.random() * 360; // Random final position
    const totalRotation = spinRotations * 360 + randomOffset;
    
    setRotation(totalRotation);
  }, []);

  const segmentAngle = 360 / choices.length;

  // Create wheel segments
  const createSegmentPath = (index: number) => {
    const startAngle = (index * segmentAngle - 90) * (Math.PI / 180);
    const endAngle = ((index + 1) * segmentAngle - 90) * (Math.PI / 180);
    const radius = 200;
    
    const x1 = 250 + radius * Math.cos(startAngle);
    const y1 = 250 + radius * Math.sin(startAngle);
    const x2 = 250 + radius * Math.cos(endAngle);
    const y2 = 250 + radius * Math.sin(endAngle);
    
    const largeArcFlag = segmentAngle > 180 ? 1 : 0;
    
    return `M 250 250 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Pointer at top */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
          className="relative"
        >
          <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-red-500 drop-shadow-lg" />
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full" />
        </motion.div>
      </div>

      {/* Spinning Wheel */}
      <motion.div
        animate={{ rotate: rotation }}
        transition={{
          duration: 4,
          ease: [0.25, 0.1, 0.25, 1], // Custom easing for deceleration
        }}
        className="relative"
      >
        <svg
          width="500"
          height="500"
          viewBox="0 0 500 500"
          className="drop-shadow-2xl max-w-[90vw] max-h-[90vh]"
        >
          {/* Draw segments */}
          {choices.map((choice, index) => {
            const color = colors[index % colors.length];
            const segmentPath = createSegmentPath(index);
            const midAngle = ((index + 0.5) * segmentAngle - 90) * (Math.PI / 180);
            const textRadius = 130;
            const textX = 250 + textRadius * Math.cos(midAngle);
            const textY = 250 + textRadius * Math.sin(midAngle);
            const textRotation = (index + 0.5) * segmentAngle;

            return (
              <g key={index}>
                {/* Segment */}
                <path
                  d={segmentPath}
                  fill={color.bg}
                  stroke="white"
                  strokeWidth="4"
                />
                
                {/* Text */}
                <text
                  x={textX}
                  y={textY}
                  fill={color.text}
                  fontSize="18"
                  fontWeight="600"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${textRotation}, ${textX}, ${textY})`}
                  className="pointer-events-none select-none"
                >
                  {choice.length > 15 ? choice.substring(0, 15) + "..." : choice}
                </text>
              </g>
            );
          })}
          
          {/* Center circle */}
          <circle cx="250" cy="250" r="40" fill="white" stroke="#E5E7EB" strokeWidth="4" />
          <circle cx="250" cy="250" r="25" fill="#F3F4F6" />
        </svg>
      </motion.div>

      {/* Spinning text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-[15%] left-1/2 -translate-x-1/2 text-center"
      >
        <h2 className="text-blue-900 mb-2">Spinning the wheel...</h2>
        <p className="text-teal-600">Good luck! 🍀</p>
      </motion.div>
    </div>
  );
}
