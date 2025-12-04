import { cn } from '@/lib/utils';

interface ValueDisplayProps {
    value: string | number;
    unit?: string;
    label?: string;
    status?: 'normal' | 'warning' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export function ValueDisplay({
    value,
    unit,
    label,
    status = 'normal',
    size = 'md',
    className
}: ValueDisplayProps) {
    const statusColors = {
        normal: "text-primary-400",
        warning: "text-yellow-400",
        danger: "text-red-500",
    };

    const sizes = {
        sm: "text-2xl",
        md: "text-4xl",
        lg: "text-5xl md:text-6xl",
    };

    return (
        <div className={cn("flex flex-col items-center justify-center", className)}>
            {label && <span className="text-gray-400 text-sm mb-1">{label}</span>}
            <div className="flex items-baseline gap-1">
                <span className={cn(
                    "font-digital font-bold tracking-wider drop-shadow-lg",
                    statusColors[status],
                    sizes[size]
                )}>
                    {value}
                </span>
                {unit && <span className="text-gray-500 text-lg font-medium">{unit}</span>}
            </div>
        </div>
    );
}
