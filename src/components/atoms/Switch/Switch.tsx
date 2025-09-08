import { InputHTMLAttributes, useState } from 'react';
import { cn } from '@/utils/cn';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const Switch = ({
  label,
  disabled,
  checked,
  onChange,
  className,
  ...props
}: SwitchProps) => {
  const [internalChecked, setInternalChecked] = useState(false);
  
  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newChecked = e.target.checked;
    
    if (!isControlled) {
      setInternalChecked(newChecked);
    }
    
    onChange?.(newChecked);
  };

  return (
    <label 
      className={cn(
        'relative inline-flex items-center cursor-pointer h-6',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      <input
        type="checkbox"
        className="sr-only peer"
        checked={currentChecked}
        disabled={disabled}
        onChange={handleChange}
        {...props}
      />
      
      {/* Track */}
      <div 
        className={cn(
          'w-11 h-6 rounded-full peer-focus:ring peer-focus:ring-main-purple/25 transition-colors bg-main-purple',
        )}
      >
        {/* Thumb */}
        <div 
          className={cn(
            'absolute bg-white rounded-full transform transition-all duration-300 ease-in-out h-5 w-5 top-0.5',
            currentChecked ? 'translate-x-5' : 'translate-x-0.5'
          )}
        />
      </div>
      
      {label && (
        <span className="ml-3 text-sm font-medium text-text-primary">
          {label}
        </span>
      )}
    </label>
  );
};