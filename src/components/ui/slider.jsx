import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

const RangeSlider = ({ value, onValueChange, min = 0, max = 100, step = 1, className }) => {
  const [localValue, setLocalValue] = React.useState(value || [min, max]);

  const handleChange = (index, newVal) => {
    let updated = [...localValue];
    updated[index] = newVal;

    if (index === 0) updated[0] = Math.min(newVal, localValue[1]);
    if (index === 1) updated[1] = Math.max(newVal, localValue[0]);

    setLocalValue(updated);
    onValueChange && onValueChange(updated);
  };

  return (
    <div className={cn("relative w-full", className)}>
      <SliderPrimitive.Root
        className="relative flex w-full h-6 touch-none select-none items-center"
        min={min}
        max={max}
        step={step}
      >
        <SliderPrimitive.Track className="relative h-1.5 w-full overflow-hidden rounded-full bg-gray-300">
          <SliderPrimitive.Range
            className="absolute h-full bg-blue-500"
            style={{
              left: `${((localValue[0] - min) / (max - min)) * 100}%`,
              width: `${((localValue[1] - localValue[0]) / (max - min)) * 100}%`,
            }}
          />
        </SliderPrimitive.Track>

        <SliderPrimitive.Thumb
          className="block h-6 w-6 rounded-full bg-white border border-gray-400 shadow cursor-pointer"
          value={localValue[0]}
          onValueChange={(val) => handleChange(0, val)}
        />
        <SliderPrimitive.Thumb
          className="block h-6 w-6 rounded-full bg-white border border-gray-400 shadow cursor-pointer"
          value={localValue[1]}
          onValueChange={(val) => handleChange(1, val)}
        />
      </SliderPrimitive.Root>

      <div className="flex justify-between mt-2 text-sm font-satoshi text-gray-700">
        <span>Min: {localValue[0]}</span>
        <span>Max: {localValue[1]}</span>
      </div>
    </div>
  );
};

export default RangeSlider;
