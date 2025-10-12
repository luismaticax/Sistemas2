import React from "react";

interface ToggleGroupProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}

const ToggleGroup: React.FC<ToggleGroupProps> = ({
  options,
  value,
  onChange,
}) => {
  return (
    <div className="flex justify-center gap-2 mb-8">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`px-6 py-2 rounded-full font-semibold border transition-all duration-200 text-base
            ${
              value === option.value
                ? "bg-orange-500 text-white border-orange-500 shadow-lg"
                : "bg-white text-orange-500 border-orange-300 hover:bg-orange-50"
            }
          `}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default ToggleGroup;
