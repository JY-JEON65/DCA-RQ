import { Layout } from '@/components/Layout';
import { StatusHeader } from '@/components/dashboard/StatusHeader';
import { DashboardInfo } from '@/components/dashboard/DashboardInfo';
import { SensorCard } from '@/components/dashboard/SensorCard';
import { ControlPanel } from '@/components/dashboard/ControlPanel';
import { Input } from '@/components/ui/Input';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
    const [dashboardData, setDashboardData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: rqmData } = await supabase.from('dca_rqm').select('*').limit(1).single();
                if (rqmData) {
                    setDashboardData(rqmData);
                }
            } catch (e) {
                console.error("Error fetching data", e);
            }
        };

        fetchData();
    }, []);

    // Calculate storage periods
    const getDaysDifference = (startDateString: string) => {
        if (!startDateString) return 0;
        const dateParts = startDateString.substring(0, 10).split('-').map(Number);
        const start = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
        const now = new Date();
        const todayLocalMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const differenceInTime = todayLocalMidnight.getTime() - start.getTime();
        const differenceInDays = Math.round(differenceInTime / (1000 * 60 * 60 * 24));
        return differenceInDays >= 0 ? differenceInDays : 0;
    };

    const totalDays = dashboardData ? getDaysDifference(dashboardData.storage_start_date) : 0;
    const currentStageDays = dashboardData ? getDaysDifference(dashboardData.current_stage_start_date) : 0;

    const handleStorageStartDateChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const newDate = e.target.value;
        if (!dashboardData) return;

        // Optimistic update
        setDashboardData({ ...dashboardData, storage_start_date: newDate });

        try {
            const { error } = await supabase
                .from('dca_rqm')
                .update({ storage_start_date: newDate })
                .eq('id', dashboardData.id);

            if (error) throw error;
        } catch (error) {
            console.error('Error updating storage start date:', error);
            // Revert on error (optional, or just show toast)
        }
    };

    const handleCurrentStageStartDateChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const newDate = e.target.value;
        if (!dashboardData) return;

        // Optimistic update
        setDashboardData({ ...dashboardData, current_stage_start_date: newDate });

        try {
            const { error } = await supabase
                .from('dca_rqm')
                .update({ current_stage_start_date: newDate })
                .eq('id', dashboardData.id);

            if (error) throw error;
        } catch (error) {
            console.error('Error updating stage start date:', error);
        }
    };

    const handleCurrentStageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        if (!dashboardData) return;

        // Optimistic update
        setDashboardData({ ...dashboardData, current_stage: newValue });

        try {
            const { error } = await supabase
                .from('dca_rqm')
                .update({ current_stage: newValue })
                .eq('id', dashboardData.id);

            if (error) throw error;
        } catch (error) {
            console.error('Error updating current stage:', error);
        }
    };

    // RQ Animation
    const [rqValue, setRqValue] = useState("0.95");

    useEffect(() => {
        const interval = setInterval(() => {
            // Random value between 0.80 and 1.20
            const randomValue = (Math.random() * (1.20 - 0.80) + 0.80).toFixed(2);
            setRqValue(randomValue);
        }, 10000); // 10 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <Layout>
            <StatusHeader />
            <DashboardInfo
                item={dashboardData?.item}
                storagePeriod={`${totalDays}일`}
                storageStartDate={dashboardData?.storage_start_date?.substring(0, 10)}
                currentStage={dashboardData?.current_stage}
                currentStagePeriod={`${currentStageDays}일`}
                currentStageStartDate={dashboardData?.current_stage_start_date?.substring(0, 10)}
                onStorageStartDateChange={handleStorageStartDateChange}
                onCurrentStageStartDateChange={handleCurrentStageStartDateChange}
                onCurrentStageChange={handleCurrentStageChange}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Temperature */}
                <SensorCard title="Temperature" value="2.5" unit="°C">
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400">Set</span>
                        <Input className="w-20 text-right" defaultValue="2.0" unit="°C" />
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400">Range</span>
                        <div className="flex gap-1">
                            <Input className="w-16 text-right" defaultValue="1.5" />
                            <span className="text-gray-500">~</span>
                            <Input className="w-16 text-right" defaultValue="2.5" />
                        </div>
                    </div>
                </SensorCard>

                {/* Humidity */}
                <SensorCard title="Humidity" value="95.0" unit="%">
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400">Range</span>
                        <div className="flex gap-1">
                            <Input className="w-16 text-right" defaultValue="90.0" />
                            <span className="text-gray-500">~</span>
                            <Input className="w-16 text-right" defaultValue="99.0" />
                        </div>
                    </div>
                </SensorCard>

                {/* O2 */}
                <SensorCard title="Oxygen (O₂)" value="2.15" unit="%">
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
                        <span className="text-gray-400">Upper</span>
                        <Input className="text-right h-7 text-xs" defaultValue="3.00" />
                        <span className="text-gray-400">Ctrl Up</span>
                        <Input className="text-right h-7 text-xs" defaultValue="2.50" />
                        <span className="text-gray-400">Set</span>
                        <Input className="text-right h-7 text-xs" defaultValue="2.00" />
                        <span className="text-gray-400">Ctrl Lo</span>
                        <Input className="text-right h-7 text-xs" defaultValue="1.50" />
                        <span className="text-gray-400">Lower</span>
                        <Input className="text-right h-7 text-xs" defaultValue="1.00" />
                    </div>
                </SensorCard>

                {/* CO2 */}
                <SensorCard title="CO₂" value="1.50" unit="%">
                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Set</span>
                            <Input className="w-20 text-right" defaultValue="1.50" unit="%" />
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Dev ±</span>
                            <Input className="w-20 text-right" defaultValue="1.00" unit="%" />
                        </div>
                    </div>
                </SensorCard>

                {/* RQ - Full Width on Mobile, or just another card */}
                <div className="md:col-span-2 lg:col-span-4">
                    <SensorCard title="R Q" value={rqValue} status="normal" className="border-yellow-500/30 bg-yellow-500/5">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-400">Set</span>
                                <Input className="w-full ml-2 text-right" defaultValue="1.00" />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-400">Range Min</span>
                                <Input className="w-full ml-2 text-right" defaultValue="0.80" />
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-400">Range Max</span>
                                <Input className="w-full ml-2 text-right" defaultValue="1.20" />
                            </div>
                        </div>
                    </SensorCard>
                </div>
            </div>

            <ControlPanel />
        </Layout>
    );
}
