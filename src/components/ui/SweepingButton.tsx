import React from 'react';

interface SweepingButtonProps {
  text: string;
  onClick?: () => void;
  color?: string; // Hex or rgba color for the sweep glow
}

export const SweepingButton: React.FC<SweepingButtonProps> = ({
  text,
  onClick,
  color = 'rgba(59, 130, 246, 1)' // Default to the electric blue from the reference
}) => {
  return (
    <button
      onClick={onClick}
      className="relative inline-flex overflow-hidden rounded-full p-[1px] bg-[#060504] group transition-transform duration-300 hover:scale-[1.02]"
    >
      {/* 1. The sweeping light (for the glowing border) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[300%] aspect-square animate-[spin_4s_linear_infinite]"
          style={{
            background: `conic-gradient(from 0deg at 50% 50%, transparent 0%, ${color} 10%, transparent 20%)`
          }}
        />
      </div>

      {/* 2. The inner button body */}
      <div className="relative w-full h-full bg-[#060504] rounded-full flex items-center justify-center overflow-hidden px-8 py-4">

        {/* 3. The sweeping light (masked to form the glowing dots) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-[300%] aspect-square animate-[spin_4s_linear_infinite]"
            style={{
              background: `conic-gradient(from 0deg at 50% 50%, transparent 0%, ${color} 10%, transparent 20%)`,
              WebkitMaskImage: 'radial-gradient(circle at center, white 1px, transparent 1.5px)',
              WebkitMaskSize: '6px 6px',
              maskImage: 'radial-gradient(circle at center, white 1px, transparent 1.5px)',
              maskSize: '6px 6px',
              opacity: 0.3 // Made lighter (more faint) based on user feedback
            }}
          />
        </div>

        {/* 4. The Button Text */}
        <span className="relative z-10 text-white font-syne font-semibold text-[16px] tracking-wide">
          {text}
        </span>
      </div>
    </button>
  );
};

export default SweepingButton;
