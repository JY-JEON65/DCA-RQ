import { Layout } from '@/components/Layout';
import { StatusHeader } from '@/components/dashboard/StatusHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';

const ATM_TO_KPA = 101.325;
const ATM_TO_MMAQ = 10332.27;
const MMAQ_TO_KGF_PER_SQM = 1.0;

interface CalculationResult {
    v0: number;
    deltaT: number;
    requiredAirbagVolume: number;
    initialPressureAtm: number;
    deltaPAtm: number;
    deltaPKpa: number;
    deltaPMmaq: number;
    deltaPKgfPerSqm: number;
    v1: number;
    p1: number;
}

export default function StatusDigital() {
    const [width, setWidth] = useState('');
    const [length, setLength] = useState('');
    const [height, setHeight] = useState('');

    // Inner calculator
    const [innerInitialTemp, setInnerInitialTemp] = useState('273');
    const [innerTempChange, setInnerTempChange] = useState('10');
    const [innerResult, setInnerResult] = useState<CalculationResult | null>(null);

    // Outer calculator
    const [outerInitialTemp, setOuterInitialTemp] = useState('273');
    const [outerInnerTempChange, setOuterInnerTempChange] = useState('15');
    const [outerInnerOuterTempDiff, setOuterInnerOuterTempDiff] = useState('25');
    const [outerResultInner, setOuterResultInner] = useState<CalculationResult | null>(null);
    const [outerResultOuter, setOuterResultOuter] = useState<CalculationResult | null>(null);

    const calculateCommonMetrics = (
        w: number,
        l: number,
        h: number,
        initialTemp: number,
        finalTemp: number
    ): CalculationResult => {
        if (initialTemp <= 0) throw new Error('초기 온도는 0K보다 커야 합니다.');

        const v0 = w * l * h;
        const deltaT = finalTemp - initialTemp;
        const requiredAirbagVolume = v0 * (Math.abs(deltaT) / initialTemp);
        const v1 = v0 * (finalTemp / initialTemp);

        const initialPressureAtm = 1.0;
        const deltaPAtm = initialPressureAtm * (Math.abs(deltaT) / initialTemp);
        const p1 = initialPressureAtm * (finalTemp / initialTemp);

        const deltaPKpa = deltaPAtm * ATM_TO_KPA;
        const deltaPMmaq = deltaPAtm * ATM_TO_MMAQ;
        const deltaPKgfPerSqm = deltaPMmaq * MMAQ_TO_KGF_PER_SQM;

        return {
            v0,
            deltaT,
            requiredAirbagVolume,
            initialPressureAtm,
            deltaPAtm,
            deltaPKpa,
            deltaPMmaq,
            deltaPKgfPerSqm,
            v1,
            p1,
        };
    };

    const calculateInner = () => {
        try {
            const w = parseFloat(width);
            const l = parseFloat(length);
            const h = parseFloat(height);
            const initTemp = parseFloat(innerInitialTemp);
            const tempChange = parseFloat(innerTempChange);

            if (!w || !l || !h || !initTemp || isNaN(tempChange)) {
                alert('모든 필드를 입력해주세요.');
                return;
            }

            const finalTemp = initTemp + tempChange;
            const result = calculateCommonMetrics(w, l, h, initTemp, finalTemp);
            setInnerResult(result);
        } catch (error: any) {
            alert(`계산 오류: ${error.message}`);
        }
    };

    const calculateOuter = () => {
        try {
            const w = parseFloat(width);
            const l = parseFloat(length);
            const h = parseFloat(height);
            const initTemp = parseFloat(outerInitialTemp);
            const innerChange = parseFloat(outerInnerTempChange);
            const innerOuterDiff = parseFloat(outerInnerOuterTempDiff);

            if (!w || !l || !h || !initTemp || isNaN(innerChange) || isNaN(innerOuterDiff)) {
                alert('모든 필드를 입력해주세요.');
                return;
            }

            const finalTempInner = initTemp + innerChange;
            const finalTempOuter = initTemp + innerOuterDiff;

            const resultInner = calculateCommonMetrics(w, l, h, initTemp, finalTempInner);
            const resultOuter = calculateCommonMetrics(w, l, h, initTemp, finalTempOuter);

            setOuterResultInner(resultInner);
            setOuterResultOuter(resultOuter);
        } catch (error: any) {
            alert(`계산 오류: ${error.message}`);
        }
    };

    const resetAll = () => {
        setWidth('');
        setLength('');
        setHeight('');
        setInnerInitialTemp('273');
        setInnerTempChange('10');
        setInnerResult(null);
        setOuterInitialTemp('273');
        setOuterInnerTempChange('15');
        setOuterInnerOuterTempDiff('25');
        setOuterResultInner(null);
        setOuterResultOuter(null);
    };

    return (
        <Layout>
            <StatusHeader />

            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-white mb-2">DCA 저장고 공기주머니 계산기</h1>
                <p className="text-gray-400">
                    창고 가로, 세로, 높이 및 온도 변화를 입력하여<br />
                    필요한 공기주머니 체적과 압력 변화를 계산합니다.
                </p>
            </div>

            {/* Common Storage Info */}
            <Card title="공통 저장고 정보" className="mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <Input label="가로 (m)" type="number" step="0.01" value={width} onChange={(e) => setWidth(e.target.value)} />
                    <Input label="세로 (m)" type="number" step="0.01" value={length} onChange={(e) => setLength(e.target.value)} />
                    <Input label="높이 (m)" type="number" step="0.01" value={height} onChange={(e) => setHeight(e.target.value)} />
                </div>
                <div className="text-right">
                    <Button variant="secondary" onClick={resetAll}>
                        <RotateCcw className="w-4 h-4" />
                        모든 필드 초기화
                    </Button>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Inner Calculator */}
                <Card className="border-green-500/30">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <h2 className="text-xl font-bold">내부형 계산기</h2>
                        <span className="text-sm text-gray-400">(창고 내부 설치)</span>
                    </div>

                    <div className="space-y-3 mb-4">
                        <Input label="초기 저장고 온도 (K)" type="number" step="0.01" value={innerInitialTemp} onChange={(e) => setInnerInitialTemp(e.target.value)} />
                        <Input label="고내 (내부 최대 온도 변화값) (K)" type="number" step="0.01" value={innerTempChange} onChange={(e) => setInnerTempChange(e.target.value)} />
                        <Input label="최종 저장고 온도 (K)" type="number" value={(parseFloat(innerInitialTemp) + parseFloat(innerTempChange || '0')).toFixed(2)} readOnly className="bg-gray-700 text-gray-400" />
                    </div>

                    <Button className="w-full bg-green-600 hover:bg-green-700 mb-4" onClick={calculateInner}>
                        <Calculator className="w-4 h-4" />
                        계산하기
                    </Button>

                    {innerResult && (
                        <div className="space-y-3">
                            <div className="bg-dark-surface p-3 rounded-lg border border-white/10">
                                <h4 className="text-sm font-semibold text-gray-300 mb-2">체적 변화 결과</h4>
                                <div className="space-y-1 text-xs">
                                    <div className="flex justify-between"><span>창고 전체 체적 (V₀):</span><span className="font-semibold">{innerResult.v0.toFixed(2)} m³</span></div>
                                    <div className="flex justify-between"><span>온도 변화 (ΔT):</span><span className="font-semibold">{innerResult.deltaT.toFixed(2)} K</span></div>
                                    <div className="flex justify-between"><span>최종 체적 (V₁):</span><span className="font-semibold">{innerResult.v1.toFixed(2)} m³</span></div>
                                    <div className="flex justify-between"><span className="text-primary-400 font-bold">필요 공기주머니 체적 (ΔV):</span><span className="font-bold text-primary-400">{innerResult.requiredAirbagVolume.toFixed(2)} m³</span></div>
                                </div>
                            </div>

                            <div className="bg-dark-surface p-3 rounded-lg border border-white/10">
                                <h4 className="text-sm font-semibold text-gray-300 mb-2">압력 변화 결과</h4>
                                <div className="space-y-1 text-xs">
                                    <div className="flex justify-between"><span>초기 압력 (P₀):</span><span className="font-semibold">{innerResult.initialPressureAtm.toFixed(3)} atm</span></div>
                                    <div className="flex justify-between"><span>최종 압력 (P₁):</span><span className="font-semibold">{innerResult.p1.toFixed(4)} atm</span></div>
                                    <div className="flex justify-between"><span>압력 변화 (ΔP atm):</span><span className="font-semibold">{innerResult.deltaPAtm.toFixed(4)} atm</span></div>
                                    <div className="flex justify-between"><span>ΔP (kPa):</span><span className="font-semibold">{innerResult.deltaPKpa.toFixed(2)} kPa</span></div>
                                    <div className="flex justify-between"><span>ΔP (mmAq):</span><span className="font-semibold">{innerResult.deltaPMmaq.toFixed(2)} mmAq</span></div>
                                    <div className="flex justify-between"><span className="text-primary-400 font-bold">ΔP (kgf/m²):</span><span className="font-bold text-primary-400">{innerResult.deltaPKgfPerSqm.toFixed(2)} kgf/m²</span></div>
                                </div>
                            </div>
                        </div>
                    )}
                </Card>

                {/* Outer Calculator */}
                <Card className="border-purple-500/30">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <h2 className="text-xl font-bold">외부형 계산기</h2>
                        <span className="text-sm text-gray-400">(창고 외부 설치)</span>
                    </div>

                    <div className="space-y-3 mb-4">
                        <Input label="초기 저장고 온도 (K)" type="number" step="0.01" value={outerInitialTemp} onChange={(e) => setOuterInitialTemp(e.target.value)} />
                        <Input label="고내 (내부 최대 온도 변화값) (K)" type="number" step="0.01" value={outerInnerTempChange} onChange={(e) => setOuterInnerTempChange(e.target.value)} />
                        <Input label="고내.외기 (내부와 외부의 최대 온도차) (K)" type="number" step="0.01" value={outerInnerOuterTempDiff} onChange={(e) => setOuterInnerOuterTempDiff(e.target.value)} />
                    </div>

                    <Button className="w-full bg-purple-600 hover:bg-purple-700 mb-4" onClick={calculateOuter}>
                        <Calculator className="w-4 h-4" />
                        계산하기
                    </Button>

                    {outerResultInner && outerResultOuter && (
                        <div className="space-y-3">
                            <div className="bg-dark-surface p-3 rounded-lg border border-green-500/30">
                                <h4 className="text-sm font-semibold text-green-400 mb-2">[고내값 적용 시] 결과</h4>
                                <div className="mb-2 text-xs">
                                    <div className="flex justify-between"><span>최종 저장고 온도:</span><span className="font-semibold text-green-400">{(parseFloat(outerInitialTemp) + parseFloat(outerInnerTempChange)).toFixed(2)} K</span></div>
                                </div>
                                <div className="space-y-1 text-xs">
                                    <div className="flex justify-between"><span>창고 전체 체적 (V₀):</span><span className="font-semibold">{outerResultInner.v0.toFixed(2)} m³</span></div>
                                    <div className="flex justify-between"><span>온도 변화 (ΔT):</span><span className="font-semibold">{outerResultInner.deltaT.toFixed(2)} K</span></div>
                                    <div className="flex justify-between"><span className="text-green-400 font-bold">필요 공기주머니 체적 (ΔV):</span><span className="font-bold text-green-400">{outerResultInner.requiredAirbagVolume.toFixed(2)} m³</span></div>
                                    <div className="flex justify-between"><span className="text-green-400 font-bold">ΔP (kgf/m²):</span><span className="font-bold text-green-400">{outerResultInner.deltaPKgfPerSqm.toFixed(2)} kgf/m²</span></div>
                                </div>
                            </div>

                            <div className="bg-dark-surface p-3 rounded-lg border border-orange-500/30">
                                <h4 className="text-sm font-semibold text-orange-400 mb-2">[고내.외기값 적용 시] 결과</h4>
                                <div className="mb-2 text-xs">
                                    <div className="flex justify-between"><span>최종 저장고 온도:</span><span className="font-semibold text-orange-400">{(parseFloat(outerInitialTemp) + parseFloat(outerInnerOuterTempDiff)).toFixed(2)} K</span></div>
                                </div>
                                <div className="space-y-1 text-xs">
                                    <div className="flex justify-between"><span>창고 전체 체적 (V₀):</span><span className="font-semibold">{outerResultOuter.v0.toFixed(2)} m³</span></div>
                                    <div className="flex justify-between"><span>온도 변화 (ΔT):</span><span className="font-semibold">{outerResultOuter.deltaT.toFixed(2)} K</span></div>
                                    <div className="flex justify-between"><span className="text-orange-400 font-bold">필요 공기주머니 체적 (ΔV):</span><span className="font-bold text-orange-400">{outerResultOuter.requiredAirbagVolume.toFixed(2)} m³</span></div>
                                    <div className="flex justify-between"><span className="text-orange-400 font-bold">ΔP (kgf/m²):</span><span className="font-bold text-orange-400">{outerResultOuter.deltaPKgfPerSqm.toFixed(2)} kgf/m²</span></div>
                                </div>
                            </div>
                        </div>
                    )}
                </Card>
            </div>

            {/* Formula Section */}
            <Card title="계산 공식 및 참고" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-dark-surface p-4 rounded-lg">
                        <h3 className="font-semibold mb-2 text-gray-300">체적 변화 공식 (이상기체 법칙)</h3>
                        <div className="space-y-1 text-sm">
                            <p><strong>P₀V₀/T₀ = P₁V₁/T₁</strong> (압력 일정시)</p>
                            <p>V₁ = V₀ × (T₁/T₀)</p>
                            <p><strong>ΔV = V₀ × (ΔT/T₀)</strong></p>
                            <p className="text-primary-400">* V₀: 창고 전체 체적 (m³)</p>
                            <p className="text-primary-400">* ΔT: 온도 변화 (K)</p>
                            <p className="text-primary-400">* T₀: 초기 온도 (K)</p>
                        </div>
                    </div>
                    <div className="bg-dark-surface p-4 rounded-lg">
                        <h3 className="font-semibold mb-2 text-gray-300">압력 변화 공식 (체적 일정시)</h3>
                        <div className="space-y-1 text-sm">
                            <p>P₁ = P₀ × (T₁/T₀)</p>
                            <p><strong>ΔP = P₀ × (ΔT/T₀)</strong></p>
                            <p className="text-primary-400">* P₀ = 1 atm (기준 압력)</p>
                            <p className="text-primary-400">* 1 atm = 101.325 kPa</p>
                            <p className="text-primary-400">* 1 atm = 10332.27 mmAq</p>
                            <p className="text-primary-400">* 1 mmAq ≈ 1 kgf/m²</p>
                        </div>
                    </div>
                </div>
            </Card>
        </Layout>
    );
}
