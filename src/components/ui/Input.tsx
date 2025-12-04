import { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    unit?: string;
}

export function Input({ className, label, unit, ...props }: InputProps) {
    return (
        <div className="flex flex-col gap-1.5">
            {label && <label className="text-xs text-gray-400 ml-1">{label}</label>}
            <div className="relative flex items-center">
                <input
                    className={cn(
                        "w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-600",
                        "focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all",
                        "disabled:opacity-50 disabled:cursor-not-allowed",
                        unit && "pr-8",
                        className
                    )}
                    {...props}
                />
                {unit && (
                    <span className="absolute right-3 text-xs text-gray-500 pointer-events-none">
                        {unit}
                    </span>
                )}
            </div>
        </div>
    );
}
