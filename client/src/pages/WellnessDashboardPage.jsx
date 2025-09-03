import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Lightbulb, BarChart2, Loader2, AlertTriangle, Apple, Dumbbell, Bed, Droplet, BrainCircuit } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './WellnessDashboardPage.css';

const iconMap = {
    Diet: <Apple className="text-green-500" />,
    Exercise: <Dumbbell className="text-red-500" />,
    Sleep: <Bed className="text-blue-500" />,
    Hydration: <Droplet className="text-cyan-500" />,
    Mindfulness: <BrainCircuit className="text-purple-500" />,
};

const HealthScoreCircle = ({ score }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="health-score-circle">
            <svg width="150" height="150" viewBox="0 0 150 150">
                <circle stroke="#334155" cx="75" cy="75" r={radius} strokeWidth="15" fill="transparent" />
                <circle stroke="url(#scoreGradient)" cx="75" cy="75" r={radius} strokeWidth="15" fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round" />
                <defs>
                    <linearGradient id="scoreGradient">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="health-score-text">{score}</div>
        </div>
    );
};

const WellnessDashboardPage = () => {
    const [report, setReport] = useState(null);
    const [chartData, setChartData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWellnessReport = async () => {
            // ... (same fetching logic as before)
            setIsLoading(true);
            setError(null);
            try {
                const token = localStorage.getItem('userToken');
                const response = await axios.get('/api/wellness-report', { headers: { 'Authorization': `Bearer ${token}` } });
                setReport(response.data.report);
                setChartData(response.data.chartData);
            } catch (err) {
                setError('Could not generate report. Please add more data (symptoms or lab reports) and try again.');
            } finally {
                setIsLoading(false);
            }
        };
        fetchWellnessReport();
    }, []);

    if (isLoading) return <div className="flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-cyan-400" /></div>;
    if (error) return <div className="text-center text-yellow-500"><AlertTriangle className="mx-auto w-12 h-12" /><p>{error}</p></div>;

    return (
        <div className="dashboard-grid">
            <div className="dashboard-card score-card">
                <h2 className="card-title">Wellness Score</h2>
                <HealthScoreCircle score={report.healthScore} />
                <p className="text-sm text-slate-400">A holistic score based on your profile.</p>
            </div>

            <div className="dashboard-card insights-card">
                <h2 className="card-title"><Lightbulb className="text-yellow-400" /> Key Insights</h2>
                {report.keyInsights.map((insight, index) => (
                    <div key={index} className="insight-item">
                        <span className="text-cyan-400">◆</span>
                        <p>{insight}</p>
                    </div>
                ))}
            </div>

            <div className="dashboard-card recommendations-card">
                <h2 className="card-title">AI Recommendations</h2>
                {report.recommendations.map((rec, index) => (
                    <div key={index} className="recommendation">
                        <h4>{iconMap[rec.icon]} {rec.title}</h4>
                        <p>{rec.description}</p>
                    </div>
                ))}
            </div>

            <div className="dashboard-card chart-card">
                <h2 className="card-title"><BarChart2 className="text-green-400" /> Health Trends</h2>
                {chartData?.length > 1 ? (
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                            <YAxis stroke="#94a3b8" fontSize={12} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                            <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} name="Cholesterol" />
                        </LineChart>
                    </ResponsiveContainer>
                ) : <p className="text-slate-400 text-center">Not enough data for a trend chart.</p>}
            </div>
        </div>
    );
};

export default WellnessDashboardPage;