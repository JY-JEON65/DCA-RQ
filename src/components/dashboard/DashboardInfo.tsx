import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Layers, Package } from 'lucide-react';

interface DashboardInfoProps {
    item?: string;
    storagePeriod?: string;
    storageStartDate?: string;
    currentStage?: string;
    currentStagePeriod?: string;
    currentStageStartDate?: string;
    onStorageStartDateChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCurrentStageStartDateChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onCurrentStageChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function DashboardInfo({
    item = '봄배추(문경)',
    storagePeriod = '120일',
    storageStartDate = '',
    currentStage = '저장단계',
    currentStagePeriod = '45일',
    currentStageStartDate = '',
    onStorageStartDateChange,
    onCurrentStageStartDateChange,
    onCurrentStageChange,
}: DashboardInfoProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
            {/* Title */}
            <div className="md:col-span-3 flex items-center justify-center">
                <Card className="w-full h-full flex items-center justify-center bg-yellow-500/10 border-yellow-500/50">
                    <h1 className="text-4xl font-bold text-yellow-400 tracking-widest">DCA-RQ</h1>
                </Card>
            </div>

            {/* Item Info */}
            <div className="md:col-span-3">
                <Card className="h-full space-y-3">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Package className="w-4 h-4" />
                        <span className="text-xs uppercase">Item</span>
                    </div>
                    <Input
                        value={item}
                        className="text-xl font-bold text-yellow-400 text-center bg-transparent border-none focus:ring-0 p-0"
                        readOnly
                    />

                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <div>
                            <label className="text-[10px] text-gray-500 block text-center">Total Period</label>
                            <div className="text-xl font-bold text-yellow-400 text-center">{storagePeriod}</div>
                        </div>
                        <div>
                            <label className="text-[10px] text-gray-500 block text-center">Start Date</label>
                            <Input
                                type="date"
                                className="text-xs text-center h-8"
                                value={storageStartDate}
                                onChange={onStorageStartDateChange}
                            />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Stage Info */}
            <div className="md:col-span-3">
                <Card className="h-full space-y-3">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Layers className="w-4 h-4" />
                        <span className="text-xs uppercase">Current Stage</span>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                        <Input
                            value={currentStage}
                            onChange={onCurrentStageChange}
                            className="text-xl font-bold text-yellow-400 text-right bg-transparent border-none focus:ring-0 p-0 w-1/2"
                        />
                        <span className="text-xl font-bold text-yellow-400">단계</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <div>
                            <label className="text-[10px] text-gray-500 block text-center">Stage Period</label>
                            <div className="text-xl font-bold text-yellow-400 text-center">{currentStagePeriod}</div>
                        </div>
                        <div>
                            <label className="text-[10px] text-gray-500 block text-center">Start Date</label>
                            <Input
                                type="date"
                                className="text-xs text-center h-8"
                                value={currentStageStartDate}
                                onChange={onCurrentStageStartDateChange}
                            />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Control Toggles */}
            <div className="md:col-span-3 flex flex-col gap-2 justify-center">
                {['O₂ Control', 'CO₂ Control', 'O₂ Manual'].map((label, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white/5 p-2 rounded-lg border border-white/10">
                        <div className={`w-8 h-4 rounded-full ${idx < 2 ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-gray-600'}`}></div>
                        <span className="text-sm font-medium text-gray-300">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
