import { Button } from '@/components/ui/Button';
import { Snowflake, Flame, Droplets, Wind, ThermometerSnowflake, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export function ControlPanel() {
    const [activeControls, setActiveControls] = useState<string[]>(['cooling']);

    const toggleControl = (id: string) => {
        setActiveControls(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const controls = [
        { id: 'cooling', label: 'COOLING', icon: Snowflake },
        { id: 'heating', label: 'HEATING', icon: Flame },
        { id: 'humid', label: 'HUMIDI', icon: Droplets },
        { id: 'dehumid', label: 'DEHUMIDI', icon: Wind },
        { id: 'defrost', label: 'DEFROST', icon: ThermometerSnowflake },
        { id: 'fault', label: 'FAULT', icon: AlertTriangle },
    ];

    return (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-6">
            {controls.map((control) => (
                <Button
                    key={control.id}
                    variant="secondary"
                    className={`flex flex-col gap-1 h-auto py-3 ${activeControls.includes(control.id) ? 'text-primary-400 border-primary-500/50 bg-primary-500/10' : 'text-gray-500'
                        }`}
                    onClick={() => toggleControl(control.id)}
                >
                    <control.icon className={`w-6 h-6 ${activeControls.includes(control.id) ? 'animate-pulse' : ''}`} />
                    <span className="text-[10px] font-bold">{control.label}</span>
                </Button>
            ))}
        </div>
    );
}
