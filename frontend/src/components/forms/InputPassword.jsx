import React, { useState } from 'react';
import { PiWarningCircleFill } from "react-icons/pi";
import { FaCheck } from "react-icons/fa6";

const InputPassword = ({ value, onChange, error }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isActive = isFocused || (value && value.length > 0);

  return (
    <div className="flex flex-col gap-2">
      {/* Input */}
      <div
        className={`relative w-full h-[55px] rounded-[4px] ${
          error
            ? 'border border-[#F2B8B5]'
            : isActive
            ? 'border-2 border-[#A8C7FA]'
            : 'border border-[#8E918F]'
        }`}
      >
        <input
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full h-full bg-transparent outline-none px-4 text-sm sm:text-base rounded-[4px]"
        />

        <label
          className={`absolute transition-all duration-300 pointer-events-none ${
            error
              ? 'top-[-8px] text-xs text-[#F2B8B5] bg-secondary px-2 left-3'
              : isActive
              ? 'top-[-8px] text-xs text-[#A8C7FA] bg-secondary px-2 left-3'
              : 'top-1/2 -translate-y-1/2 text-base text-[#C4C7C5] left-3.5'
          }`}
        >
          Password
        </label>
      </div>

      {/* Error */}
      {error && (
        <p className="text-[#F2B8B5] text-xs flex items-center gap-1">
          <PiWarningCircleFill className='text-[15px]' />
          {error}
        </p>
      )}

      {/* Show Password Custom Checkbox */}
      <div className="flex items-center gap-2">
        <label className="relative flex items-center gap-2 cursor-pointer group select-none">
          {/* Hidden Original Checkbox */}
          <input
            type="checkbox"
            className="sr-only"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          
          {/* Custom Styled Box */}
          <div className={`
            w-[18px] h-[18px] flex items-center justify-center 
            border-2 rounded-sm transition-all
            ${showPassword ? 'bg-[#A8C7FA] border-[#A8C7FA]' : 'border-[#A8C7FA] bg-transparent'}
          `}>
            {showPassword && <FaCheck className="text-black text-[12px] font-bold" />}
          </div>

          <span className="text-sm">Show password</span>
        </label>
      </div>
    </div>
  );
};

export default InputPassword;