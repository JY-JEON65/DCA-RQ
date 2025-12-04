import { HTMLMotionProps, motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isActive?: boolean;
}

export function Button({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isActive,
    ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-gradient-to-br from-primary-600 to-primary-800 hover:from-primary-500 hover:to-primary-700 text-white border border-primary-500/30",
        secondary: "bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10",
        danger: "bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30",
        ghost: "bg-transparent hover:bg-white/5 text-gray-400 hover:text-white",
    };

    const activeStyles = isActive
        ? "ring-2 ring-primary-400 ring-offset-2 ring-offset-dark-bg from-primary-500 to-primary-700 text-white"
        : "";

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
        icon: "p-2",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={cn(
                "rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2",
                variants[variant],
                sizes[size],
                activeStyles,
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
