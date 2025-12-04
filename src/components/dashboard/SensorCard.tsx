import { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';
import { ValueDisplay } from '@/components/ui/ValueDisplay';
import { cn } from '@/lib/utils';

interface SensorCardProps {
    title: string;
    value: string | number;
    unit?: string;
    status?: 'normal' | 'warning' | 'danger';
    children?: ReactNode;
    className?: string;
    valueSize?: 'sm' | 'md' | 'lg';
}

export function SensorCard({
    title,
    value,
    unit,
    status = 'normal',
    children,
    className,
    valueSize = 'md'
}: SensorCardProps) {
    return (
        <Card className={cn("flex flex-col h-full", className)}>
            <div className="text-gray-400 text-sm font-medium mb-2 uppercase tracking-wider border-b border-white/5 pb-2">
                {title}
            </div>

            <div className="flex-grow flex items-center justify-center py-4">
                <ValueDisplay
                    value={value}
                    unit={unit}
                    status={status}
                    size={valueSize}
                />
            </div>

            {children && (
                <div className="mt-auto space-y-2 bg-black/20 p-3 rounded-lg border border-white/5">
                    {children}
                </div>
            )}
        </Card>
    );
}
