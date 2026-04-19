import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AminatedBackground from '../components/UI/AminatedBackground';

const Landing = () => {
    const navigate = useNavigate();

    const features = [
        { icon: '🌡️', title: 'Real-time Weather', desc: 'Accurate current conditions' },
        { icon: '📅', title: '7-Day Forecast', desc: 'Plan your week ahead' },
        { icon: '💨', title: 'Air Quality', desc: 'Monitor AQI levels' },
        { icon: '🗺️', title: 'Interactive Maps', desc: 'Visual location tracking' },
        { icon: '🌬️', title: 'Wind Animation', desc: 'Beautiful weather effects' },
        { icon: '📊', title: 'Weather Trends', desc: 'Temperature charts' },
    ];

    return (
        <div className="min-h-screen relative">
            <AminatedBackground />
            <div className="relative z-10">
                <div className="container mx-auto px-4 py-20 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <h1 className="text-6xl md:text-7xl font-bold mb-6">
                            <span className="gradient-text">Smart Weather</span>
                            <br />Dashboard
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                            Experience weather like never before with real-time data, beautiful animations, and professional forecasting tools.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/login')} className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg">
                                Get Started
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => navigate('/register')} className="px-8 py-3 rounded-xl glass font-semibold">
                                Sign Up Free
                            </motion.button>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-24">
                        <h2 className="text-3xl font-bold mb-12 gradient-text">Powerful Features</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((feature, index) => (
                                <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05 }} className="glass-card p-6 text-center">
                                    <div className="text-5xl mb-4">{feature.icon}</div>
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Landing;