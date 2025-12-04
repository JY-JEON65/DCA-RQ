import { Button } from '@/components/ui/Button';
import { Home, Activity, Gauge, Bell, TrendingUp, Menu, Power } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export function StatusHeader() {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { icon: Home, label: 'MAIN', path: '/' },
        { icon: Activity, label: 'DIGITAL', path: '/status-digital' },
        { icon: Gauge, label: 'ANALOG', path: '/status-analog' },
        { icon: Bell, label: 'ALARM', path: '/alarm' },
        { icon: TrendingUp, label: 'TREND', path: '/trend' },
        { icon: Menu, label: 'RQ-SET', path: '/settings' },
    ];

    return (
        <div className="flex flex-col gap-4 mb-6">
            <div className="flex justify-between items-center bg-dark-surface/50 p-2 rounded-xl border border-white/5 backdrop-blur-sm">
                <Button size="icon" className="rounded-full w-12 h-12 bg-dark-surface border-gray-600">
                    <Power className="text-green-400 w-6 h-6" />
                </Button>

                {/* Desktop Navigation */}
                <div className="hidden md:flex gap-2 overflow-x-auto">
                    {navItems.map((item) => (
                        <Link key={item.label} to={item.path}>
                            <Button
                                variant={location.pathname === item.path ? 'primary' : 'secondary'}
                                className="whitespace-nowrap"
                                size="sm"
                            >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </Button>
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden relative">
                    <Button
                        variant="secondary"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Menu className="w-5 h-5" />
                        MENU
                    </Button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden grid grid-cols-2 gap-2 bg-dark-surface p-4 rounded-xl border border-white/10 z-50"
                    >
                        {navItems.map((item) => (
                            <Link key={item.label} to={item.path} onClick={() => setIsMenuOpen(false)}>
                                <Button
                                    variant={location.pathname === item.path ? 'primary' : 'secondary'}
                                    className="w-full justify-start"
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </Button>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
