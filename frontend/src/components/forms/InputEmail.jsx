import React, { useState } from 'react';
import { PiWarningCircleFill } from "react-icons/pi";

const InputEmail = ({ value, onChange, error }) => {
  const [isFocused, setIsFocused] = useState(false);

  const isActive = isFocused || value;

  return (
    <div className="flex flex-col gap-1">
      <div
        className={`relative w-full h-[55px] border  rounded-[4px] ${
          error
            ? 'border-[#F2B8B5]'
            : isActive
            ? 'border-[#A8C7FA] border-2'
            : 'border-[#8E918F] border-[1px] '
        }`}
      >
        <input
          type="text"
          autoComplete="off"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full h-full bg-transparent outline-none px-4 text-sm sm:text-base rounded-[10px]"
        />

        <label
          className={`absolute transition-all duration-300 pointer-events-none ${
            error
              ? 'top-[-8px] text-xs text-[#F2B8B5] bg-secondary px-2 left-3'
              : isActive
              ? 'top-[-8px] text-xs text-[#A8C7FA] bg-secondary     px-2 left-3'
              : 'top-1/2 -translate-y-1/2 text-base text-[#C4C7C5] left-3.5'
          }`}
        >
          Email or Phone
        </label>
      </div>

      {error && <p className="text-[#F2B8B5] text-xs  flex items-center gap-1">  <span><PiWarningCircleFill className='  text-[15px]'/></span> {error}</p>}
    </div>
  );
};

export default InputEmail;
