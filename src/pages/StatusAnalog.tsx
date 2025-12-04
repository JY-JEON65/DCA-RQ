import { Layout } from '@/components/Layout';
import { StatusHeader } from '@/components/dashboard/StatusHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Calculator } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ChartOptions,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const RECOVERY_RATE_DATA: Record<number, number> = {
    95.0: 68.0,
    99.0: 50.0,
    99.9: 33.0,
    99.99: 23.0,
    99.999: 16.0,
};

const SAFETY_FACTOR = 1.1;

export default function StatusAnalog() {
    const [flowRate, setFlowRate] = useState('30');
    const [purity, setPurity] = useState('99');
    const [airPurity, setAirPurity] = useState('78.0');
    const [recoveryRate, setRecoveryRate] = useState(0);
    const [requiredAirFlow, setRequiredAirFlow] = useState(0);

    const getRecoveryRate = (nitrogenPurity: number): number => {
        const sortedPurities = Object.keys(RECOVERY_RATE_DATA)
            .map(Number)
            .sort((a, b) => a - b);

        if (nitrogenPurity in RECOVERY_RATE_DATA) {
            return RECOVERY_RATE_DATA[nitrogenPurity];
        }

        if (nitrogenPurity < sortedPurities[0]) {
            return RECOVERY_RATE_DATA[sortedPurities[0]];
        }

        if (nitrogenPurity > sortedPurities[sortedPurities.length - 1]) {
            return RECOVERY_RATE_DATA[sortedPurities[sortedPurities.length - 1]];
        }

        for (let i = 0; i < sortedPurities.length - 1; i++) {
            const p1 = sortedPurities[i];
            const p2 = sortedPurities[i + 1];
            if (p1 < nitrogenPurity && nitrogenPurity < p2) {
                const r1 = RECOVERY_RATE_DATA[p1];
                const r2 = RECOVERY_RATE_DATA[p2];
                return r1 + ((nitrogenPurity - p1) * (r2 - r1)) / (p2 - p1);
            }
        }

        throw new Error('회수율 계산 오류');
    };

    const calculateRequiredAirFlow = (
        flow: number,
        pur: number,
        recovery: number,
        airPur: number
    ): number => {
        if (recovery === 0 || airPur === 0) {
            throw new Error('회수율과 공기 중 질소순도는 0이 될 수 없습니다.');
        }
        const base = (flow * pur) / (recovery * airPur) * SAFETY_FACTOR;
        return base * 100;
    };

    const performCalculation = () => {
        try {
            const flow = parseFloat(flowRate);
            const pur = parseFloat(purity);
            const airPur = parseFloat(airPurity);

            if (isNaN(flow) || isNaN(pur) || isNaN(airPur) || flow <= 0 || pur <= 0 || airPur <= 0) {
                alert('모든 필드에 유효한 양의 숫자를 입력해 주세요.');
                return;
            }

            const recovery = getRecoveryRate(pur);
            setRecoveryRate(recovery);

            const required = calculateRequiredAirFlow(flow, pur, recovery, airPur);
            setRequiredAirFlow(required);
        } catch (error: any) {
            alert(`계산 오류: ${error.message}`);
        }
    };

    useEffect(() => {
        performCalculation();
    }, []);

    // Chart data for Recovery Rate
    const purities = Object.keys(RECOVERY_RATE_DATA).map(Number).sort((a, b) => a - b);
    const rates = purities.map((p) => RECOVERY_RATE_DATA[p]);

    const recoveryRateChartData = {
        datasets: [
            {
                label: '회수율 데이터',
                data: purities.map((p, i) => ({ x: p, y: rates[i] })),
                borderColor: '#34D399',
                backgroundColor: '#34D399',
                pointRadius: 4,
                tension: 0.1,
            },
            {
                label: '계산 지점',
                data: [{ x: parseFloat(purity), y: recoveryRate }],
                borderColor: '#EF4444',
                backgroundColor: '#EF4444',
                pointRadius: 8,
                showLine: false,
            },
        ],
    };

    // Chart data for Air Flow
    const purityRange = Array.from({ length: 200 }, (_, i) => 95 + ((99.999 - 95) * i) / 199);
    const airFlowValues = purityRange.map((p) => ({
        x: p,
        y: calculateRequiredAirFlow(parseFloat(flowRate), p, getRecoveryRate(p), parseFloat(airPurity)),
    }));

    const airFlowChartData = {
        datasets: [
            {
                label: `N₂ ${flowRate} Nm³/h 기준`,
                data: airFlowValues,
                borderColor: '#60A5FA',
                backgroundColor: '#60A5FA',
                pointRadius: 0,
                tension: 0.1,
            },
            {
                label: '현재 계산 지점',
                data: [{ x: parseFloat(purity), y: requiredAirFlow }],
                borderColor: '#EF4444',
                backgroundColor: '#EF4444',
                pointRadius: 8,
                showLine: false,
            },
        ],
    };

    const chartOptions: ChartOptions<'line'> = {
        scales: {
            x: {
                type: 'linear',
                title: { display: true, text: '생산 질소 순도 (%)', color: '#9CA3AF' },
                ticks: { color: '#E5E7EB' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
            },
            y: {
                title: { display: true, text: '값', color: '#9CA3AF' },
                ticks: { color: '#E5E7EB' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
            },
        },
        plugins: {
            legend: { labels: { color: '#E5E7EB' } },
        },
        responsive: true,
        maintainAspectRatio: false,
    };

    return (
        <Layout>
            <StatusHeader />

            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-white mb-2">질소 발생기 필요 공기량 대시보드</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Input Section */}
                <Card title="입력 값">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <Input
                            label="생산 질소량 (Nm³/h)"
                            type="number"
                            step="any"
                            value={flowRate}
                            onChange={(e) => setFlowRate(e.target.value)}
                        />
                        <Input
                            label="생산 질소순도 (%)"
                            type="number"
                            step="any"
                            value={purity}
                            onChange={(e) => setPurity(e.target.value)}
                        />
                    </div>
                    <Input
                        label="공기 중 질소순도 (%)"
                        type="number"
                        step="any"
                        value={airPurity}
                        onChange={(e) => setAirPurity(e.target.value)}
                        className="mb-4"
                    />
                    <Button className="w-full" onClick={performCalculation}>
                        <Calculator className="w-4 h-4" />
                        계산 및 그래프 생성
                    </Button>

                    <div className="mt-6 bg-dark-surface p-4 rounded-lg border border-white/10">
                        <h3 className="text-base font-bold mb-3">계산 공식 & 데이터</h3>
                        <div className="space-y-2 text-sm">
                            <div className="bg-dark-bg p-2 rounded">
                                <div className="font-semibold text-gray-400 mb-1">회수율</div>
                                <div className="text-white">(생산 질소량 × 순도) / (공기량 × 공기중 N₂)</div>
                            </div>
                            <div className="bg-dark-bg p-2 rounded">
                                <div className="font-semibold text-gray-400 mb-1">공기량</div>
                                <div className="text-white">(생산량 × 순도) / (회수율 × 공기중 N₂) × 1.1</div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Results Section */}
                <Card title="계산 결과">
                    <div className="space-y-4 mb-6">
                        <div className="flex items-center justify-between bg-dark-surface p-4 rounded-lg border border-green-500/30">
                            <span className="font-medium text-gray-300">계산된 회수율:</span>
                            <span className="font-bold text-green-400 text-xl">{recoveryRate.toFixed(2)} %</span>
                        </div>
                        <div className="flex items-center justify-between bg-dark-surface p-4 rounded-lg border border-primary-500/30">
                            <span className="font-medium text-gray-300">최종 필요 공기량:</span>
                            <span className="font-bold text-primary-400 text-xl">{requiredAirFlow.toFixed(2)} Nm³/h</span>
                        </div>
                    </div>

                    <div className="bg-dark-surface p-4 rounded-lg border border-white/10">
                        <h3 className="text-base font-bold mb-3">PSA Tower 인입조건</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-xs text-left text-gray-300">
                                <thead className="text-xs text-gray-400 uppercase bg-gray-700">
                                    <tr>
                                        <th className="px-3 py-2">질소순도 (%)</th>
                                        <th className="px-3 py-2">회수율 (%)</th>
                                        <th className="px-3 py-2">순도공기</th>
                                        <th className="px-3 py-2">비고</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="bg-gray-800 border-b border-gray-700">
                                        <td className="px-3 py-2 font-medium text-white">95</td>
                                        <td className="px-3 py-2">68</td>
                                        <td className="px-3 py-2">59.11</td>
                                        <td className="px-3 py-2" rowSpan={5}>7bar, 30℃</td>
                                    </tr>
                                    <tr className="bg-gray-800 border-b border-gray-700">
                                        <td className="px-3 py-2 font-medium text-white">99</td>
                                        <td className="px-3 py-2">50</td>
                                        <td className="px-3 py-2">83.77</td>
                                    </tr>
                                    <tr className="bg-gray-800 border-b border-gray-700">
                                        <td className="px-3 py-2 font-medium text-white">99.9</td>
                                        <td className="px-3 py-2">33</td>
                                        <td className="px-3 py-2">128.08</td>
                                    </tr>
                                    <tr className="bg-gray-800 border-b border-gray-700">
                                        <td className="px-3 py-2 font-medium text-white">99.99</td>
                                        <td className="px-3 py-2">23</td>
                                        <td className="px-3 py-2">183.93</td>
                                    </tr>
                                    <tr className="bg-gray-800">
                                        <td className="px-3 py-2 font-medium text-white">99.999</td>
                                        <td className="px-3 py-2">16</td>
                                        <td className="px-3 py-2">264.42</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="질소 농도에 따른 공기 회수율">
                    <div className="h-64">
                        <Line data={recoveryRateChartData} options={{ ...chartOptions, scales: { ...chartOptions.scales, y: { ...chartOptions.scales?.y, title: { display: true, text: '회수율 (%)', color: '#9CA3AF' } } } }} />
                    </div>
                </Card>

                <Card title="질소 순도에 따른 필요 공기량">
                    <div className="h-64">
                        <Line data={airFlowChartData} options={{ ...chartOptions, scales: { ...chartOptions.scales, y: { ...chartOptions.scales?.y, title: { display: true, text: '필요 공기량 (Nm³/h)', color: '#9CA3AF' } } } }} />
                    </div>
                </Card>
            </div>
        </Layout>
    );
}
