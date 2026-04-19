import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';
import Navbar from '../components/Layouts/Navbar';
import CurrentWeather from '../components/Dashboard/CurrentWeather';
import ForecastCard from '../components/Dashboard/ForecastCard';
import AQIWidget from '../components/Dashboard/AQIWidget';
import WeatherMap from '../components/Dashboard/WeatherMap';
import WeatherChart from '../components/Dashboard/WeatherChart';
import SearchHistory from '../components/Dashboard/SearchHistory';
import LoadingSkeleton from '../components/UI/LoadingSkeleton';
import AminatedBackground from '../components/UI/AminatedBackground';
import PakistanWeather from '../components/Dashboard/PakistanWeather';

const Dashboard = () => {
    const { user } = useAuth();
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchHistory, setSearchHistory] = useState([]);
    const [searchCity, setSearchCity] = useState('Islamabad');
    const [searchCountry, setSearchCountry] = useState('PK');
    const [showCountryInput, setShowCountryInput] = useState(false);
    const [popularCities, setPopularCities] = useState([
        { name: 'Islamabad', country: 'PK', flag: '🇵🇰' },
        { name: 'London', country: 'GB', flag: '🇬🇧' },
        { name: 'New York', country: 'US', flag: '🇺🇸' },
        { name: 'Tokyo', country: 'JP', flag: '🇯🇵' },
        { name: 'Paris', country: 'FR', flag: '🇫🇷' },
        { name: 'Dubai', country: 'AE', flag: '🇦🇪' },
        { name: 'Sydney', country: 'AU', flag: '🇦🇺' },
        { name: 'Toronto', country: 'CA', flag: '🇨🇦' },
    ]);

    const fetchWeatherData = async (city, country) => {
        if (!city.trim()) {
            toast.error('Please enter a city name');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            // If country is provided, use it; otherwise just city
            const url = country && country.trim()
                ? `http://localhost:5000/api/weather/${encodeURIComponent(city)}/${encodeURIComponent(country)}`
                : `http://localhost:5000/api/weather/${encodeURIComponent(city)}`;

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setWeatherData(response.data);
            fetchSearchHistory();
            toast.success(`📍 Weather loaded for ${response.data.location.city}, ${response.data.location.country}`);
        } catch (error) {
            toast.error(error.response?.data?.message || `Could not find weather for "${city}". Please check the city name.`);
        } finally {
            setLoading(false);
        }
    };

    const fetchSearchHistory = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5000/api/weather/history', {
                headers: { Authorization: `Bearer ${token}` },
            });
            setSearchHistory(response.data);
        } catch (error) {
            console.error('Failed to fetch history:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchCity.trim()) {
            fetchWeatherData(searchCity, searchCountry);
        }
    };

    const handlePopularCityClick = (city, country) => {
        setSearchCity(city);
        setSearchCountry(country);
        fetchWeatherData(city, country);
    };

    useEffect(() => {
        // Load default city (Islamabad - Pakistan)
        fetchWeatherData('Islamabad', 'PK');
    }, []);

    if (loading && !weatherData) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-4 py-8">
                    <LoadingSkeleton />
                </div>
            </div>
        );
    }

    const { darkMode } = useTheme();

    return (
        <div className="min-h-screen relative">
            <AminatedBackground />
            <div className="relative z-10">
                <Navbar />
                <div className="container mx-auto px-4 py-8">
                    {/* Search Section */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6 mb-8"
                    >
                        <form onSubmit={handleSearch} className="space-y-4">
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                                        🌍 City Name *
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Islamabad, London, New York, Tokyo"
                                        value={searchCity}
                                        onChange={(e) => setSearchCity(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                        required
                                    />
                                </div>

                                <div className="md:w-48">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            📍 Country Code
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setShowCountryInput(!showCountryInput)}
                                            className="text-xs text-blue-600 hover:text-blue-700"
                                        >
                                            {showCountryInput ? 'Hide' : 'Show optional'}
                                        </button>
                                    </div>
                                    {showCountryInput && (
                                        <input
                                            type="text"
                                            placeholder="e.g., PK, US, GB"
                                            value={searchCountry}
                                            onChange={(e) => setSearchCountry(e.target.value.toUpperCase())}
                                            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            maxLength="2"
                                        />
                                    )}
                                </div>

                                <div className="flex items-end">
                                    <button
                                        type="submit"
                                        className="w-full md:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:shadow-xl transition-all"
                                    >
                                        🔍 Search Weather
                                    </button>
                                </div>
                            </div>

                            <div className="text-xs text-gray-500 text-center mt-2">
                                💡 Tip: Just enter the city name. Country code is optional!
                            </div>
                        </form>

                        {/* Popular Cities */}
                        <div className="mt-6">
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                                🌟 Popular Cities:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {popularCities.map((city, index) => (
                                    <motion.button
                                        key={index}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handlePopularCityClick(city.name, city.country)}
                                        className="px-3 py-1.5 rounded-full bg-white/30 hover:bg-white/50 dark:bg-gray-800/30 dark:hover:bg-gray-800/50 transition-all text-sm"
                                    >
                                        {city.flag} {city.name}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        <div className="lg:col-span-3 space-y-6">
                            {weatherData && (
                                <>
                                    <CurrentWeather data={weatherData} />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <WeatherChart forecast={weatherData.forecast} />
                                        <WeatherMap location={weatherData.location} weather={weatherData} />
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="space-y-6">
                            <PakistanWeather onSelectCity={(city, country) => {
                                setSearchCity(city);
                                setSearchCountry(country);
                                fetchWeatherData(city, country);
                            }} />
                            {weatherData && <AQIWidget aqi={weatherData.aqi} />}
                            <SearchHistory history={searchHistory} onSelect={(city, country) => {
                                setSearchCity(city);
                                setSearchCountry(country);
                                fetchWeatherData(city, country);
                            }} />
                        </div>
                    </div>

                    {weatherData && weatherData.forecast && (
                        <div className="mt-8">
                            <h3 className="text-2xl font-bold mb-4 gradient-text">📅 7-Day Forecast</h3>
                            <div className="overflow-x-auto pb-4">
                                <div className="flex gap-4 min-w-max">
                                    {weatherData.forecast.map((day, index) => (
                                        <ForecastCard key={index} day={day} index={index} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;