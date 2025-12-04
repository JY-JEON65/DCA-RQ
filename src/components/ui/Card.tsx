import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
}

export function Card({ children, className, title }: CardProps) {
    return (
        <div className={cn(
            "bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-xl",
            "hover:bg-white/10 transition-colors duration-300",
            className
        )}>
            {title && (
                <h3 className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider">
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
}
