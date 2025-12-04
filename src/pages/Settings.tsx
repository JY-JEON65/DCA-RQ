import { Layout } from '@/components/Layout';
import { StatusHeader } from '@/components/dashboard/StatusHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Save } from 'lucide-react';

export default function Settings() {
    return (
        <Layout>
            <StatusHeader />

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-white">DCA-RQ Settings</h1>
                <Button>
                    <Save className="w-4 h-4" />
                    Save Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                    <Card title="RQ Measurement Settings">
                        <div className="space-y-4">
                            <Input label="Measurement Cycle" unit="min" defaultValue="60" />
                            <Input label="Measurement Time" unit="min" defaultValue="30" />
                            <Input label="Measurement Count" unit="times" defaultValue="5" />
                        </div>
                    </Card>

                    <Card title="RQ Input">
                        <div className="space-y-4">
                            <Input label="Setting" defaultValue="1.00" />
                            <Input label="Deviation" unit="±" defaultValue="0.05" />
                            <Input label="Current RQ" defaultValue="0.98" readOnly className="text-yellow-400 font-bold" />
                            <Input label="Current O₂ Setting" defaultValue="2.00" unit="%" />
                        </div>
                    </Card>

                    <Card title="O₂ Concentration Change Value">
                        <div className="space-y-4">
                            <Input label="RQ Setting > RQ Calc" unit="%" defaultValue="0.10" />
                            <Input label="RQ Setting = RQ Calc" unit="%" defaultValue="0.00" />
                            <Input label="RQ Setting < RQ Calc" unit="%" defaultValue="-0.10" />
                            <Input label="RQ Change Maintain Count" unit="times" defaultValue="3" />
                            <Input label="RQ Measurement Stabilization" unit="min" defaultValue="10" />
                        </div>
                    </Card>

                    <Card title="Warning Conditions">
                        <div className="space-y-4">
                            <Input label="Alarm Cycle Point" defaultValue="3" />
                            <Input label="Alarm Notification Deviation" unit="%" defaultValue="0.50" />
                        </div>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <Card title="DCA-RQ Initial Environment Settings">
                        <div className="space-y-4">
                            <Input label="O₂ Upper Limit" unit="%" defaultValue="3.00" />
                            <Input label="O₂ Setting" unit="%" defaultValue="2.00" />
                            <Input label="O₂ Deviation" unit="±%" defaultValue="0.10" />
                            <Input label="O₂ Lower Limit" unit="%" defaultValue="1.00" />

                            <div className="border-t border-white/10 my-4"></div>

                            <Input label="CO₂ Setting" unit="%" defaultValue="1.50" className="text-green-400" />
                            <Input label="CO₂ Deviation" unit="±%" defaultValue="0.50" className="text-green-400" />

                            <div className="border-t border-white/10 my-4"></div>

                            <Input label="O₂ Setting Init" unit="%" defaultValue="2.00" />
                            <Input label="O₂ Recovery Concentration" unit="%" defaultValue="2.50" />
                        </div>
                    </Card>

                    <Card title="Other Settings">
                        <div className="space-y-4">
                            <Input label="Low Oxygen Measurement Cycle" unit="times" defaultValue="10" />
                        </div>
                    </Card>
                </div>
            </div>
        </Layout>
    );
}
