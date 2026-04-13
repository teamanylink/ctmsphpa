import React from 'react';
import { cn } from '../../lib/utils';

interface RadioCardProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export const RadioCard = React.forwardRef<HTMLInputElement, RadioCardProps>(
  ({ className, label, description, icon, ...props }, ref) => {
    return (
      <label
        className={cn(
          'relative flex cursor-pointer rounded-2xl border bg-white p-5 transition-all hover:border-gray-300 focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2',
          props.checked ? 'border-black bg-gray-50/50' : 'border-gray-200',
          className
        )}
      >
        <input
          type="radio"
          ref={ref}
          className="sr-only"
          {...props}
        />
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-4">
            {icon && <div className={cn("transition-colors", props.checked ? "text-black" : "text-gray-400")}>{icon}</div>}
            <div className="flex flex-col">
              <span className={cn("text-sm font-medium transition-colors", props.checked ? "text-black" : "text-gray-700")}>
                {label}
              </span>
              {description && (
                <span className="text-sm text-gray-500 mt-0.5">
                  {description}
                </span>
              )}
            </div>
          </div>
          <div
            className={cn(
              "h-5 w-5 rounded-full border flex items-center justify-center transition-colors",
              props.checked ? "border-black bg-black" : "border-gray-300"
            )}
          >
            {props.checked && <div className="h-2 w-2 rounded-full bg-white" />}
          </div>
        </div>
      </label>
    );
  }
);
RadioCard.displayName = 'RadioCard';
