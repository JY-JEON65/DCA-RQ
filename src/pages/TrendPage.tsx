import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Database } from 'lucide-react';

export default function TrendPage() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/');
        }, 5000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-dark-bg to-dark-surface flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl w-full"
            >
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-12 shadow-2xl text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="mb-6 flex justify-center"
                    >
                        <div className="relative">
                            <Database className="w-24 h-24 text-primary-400" strokeWidth={1.5} />
                            <TrendingUp className="w-12 h-12 text-green-400 absolute -top-2 -right-2" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-5xl font-bold text-white mb-4"
                    >
                        DATA 가 없음
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-gray-400 mb-8"
                    >
                        TREND ANALYSIS
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center justify-center gap-2"
                    >
                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
                        <p className="text-gray-500 text-sm">5초 후 메인 화면으로 돌아갑니다</p>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
