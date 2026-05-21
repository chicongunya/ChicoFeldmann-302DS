import { forwardRef } from "react";
import { Input } from "@/app/components/ui/input";

interface MaskedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  mask: string;
}

function applyMask(value: string, mask: string): string {
  let result = "";
  let valueIndex = 0;

  for (let i = 0; i < mask.length && valueIndex < value.length; i++) {
    const maskChar = mask[i];

    if (maskChar === "9") {
      if (/\d/.test(value[valueIndex])) {
        result += value[valueIndex];
        valueIndex++;
      } else {
        return result;
      }
    } else if (maskChar === "a") {
      if (/[A-Za-z]/.test(value[valueIndex])) {
        result += value[valueIndex];
        valueIndex++;
      } else {
        return result;
      }
    } else {
      result += maskChar;
      if (value[valueIndex] === maskChar) {
        valueIndex++;
      }
    }
  }

  return result;
}

export const MaskedInput = forwardRef<HTMLInputElement, MaskedInputProps>(
  ({ mask, onChange, value, ...props }, ref) => {
    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
      const newValue = event.target.value;
      const maskedValue = applyMask(newValue, mask);
      
      event.target.value = maskedValue;
      onChange?.(event);
    }

    return (
      <Input
        ref={ref}
        value={value}
        onChange={handleChange}
        {...props}
      />
    );
  },
);

MaskedInput.displayName = "MaskedInput";
