import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../../store';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const CodingPage = () => {
    const navigate = useNavigate();
    const { coding, updatePlatform } = useStore();
    const [activeTab, setActiveTab] = useState('github');

    const platforms = [
        {
            id: 'github',
            name: 'GitHub',
            icon: '🐙',
            color: 'bg-gray-700',
            fields: [
                { key: 'username', label: 'Username', placeholder: 'johndoe' },
                { key: 'profileUrl', label: 'Profile URL', placeholder: 'https://github.com/johndoe' },
            ],
            metrics: [
                { key: 'commitsPerWeek', label: 'Commits/Week', icon: '📊' },
                { key: 'stars', label: 'Total Stars', icon: '⭐' },
                { key: 'prs', label: 'Pull Requests', icon: '🔀' },
            ],
        },
        {
            id: 'leetcode',
            name: 'LeetCode',
            icon: '🟠',
            color: 'bg-orange-500',
            fields: [
                { key: 'username', label: 'Username', placeholder: 'johndoe' },
                { key: 'profileUrl', label: 'Profile URL', placeholder: 'https://leetcode.com/johndoe' },
            ],
            metrics: [
                { key: 'problemsSolved', label: 'Problems Solved', icon: '✅' },
                { key: 'contestRating', label: 'Contest Rating', icon: '🏆' },
            ],
        },
        {
            id: 'codeforces',
            name: 'Codeforces',
            icon: '🔴',
            color: 'bg-blue-600',
            fields: [
                { key: 'handle', label: 'Handle', placeholder: 'johndoe' },
                { key: 'profileUrl', label: 'Profile URL', placeholder: 'https://codeforces.com/profile/johndoe' },
            ],
            metrics: [
                { key: 'rating', label: 'Rating', icon: '📈' },
                { key: 'contests', label: 'Contests', icon: '🎯' },
            ],
        },
        {
            id: 'codechef',
            name: 'CodeChef',
            icon: '🟤',
            color: 'bg-amber-700',
            fields: [
                { key: 'handle', label: 'Handle', placeholder: 'johndoe' },
                { key: 'profileUrl', label: 'Profile URL', placeholder: 'https://codechef.com/users/johndoe' },
            ],
            metrics: [
                { key: 'rating', label: 'Rating', icon: '⭐' },
                { key: 'contests', label: 'Contests', icon: '🏅' },
            ],
        },
    ];

    const activePlatform = platforms.find((p) => p.id === activeTab);
    const platformData = coding.platforms[activeTab] || {};

    const handleInputChange = (field, value) => {
        updatePlatform(activeTab, { [field]: value });
    };

    const handleMetricChange = (metric, value) => {
        const metrics = platformData.metrics || {};
        updatePlatform(activeTab, {
            metrics: { ...metrics, [metric]: value },
        });
    };

    const handleFetchProfile = async () => {
        // Placeholder for API call to fetch profile data
        alert(`Fetching ${activePlatform.name} profile... (API integration pending)`);
    };

    const completedPlatforms = platforms.filter(
        (p) => coding.platforms[p.id]?.profileUrl
    ).length;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Coding Profiles
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Connect your coding platforms to analyze your technical skills
                        </p>
                    </div>
                    <Button onClick={() => navigate('/psychometric')}>
                        Next: Personality Test →
                    </Button>
                </div>

                {/* Progress Stats */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Profiles Connected</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                                {completedPlatforms} / {platforms.length}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Completion</p>
                            <p className="text-3xl font-bold text-blue-600 mt-1">
                                {Math.round((completedPlatforms / platforms.length) * 100)}%
                            </p>
                        </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                        <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(completedPlatforms / platforms.length) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Platform Tabs */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
                    <div className="border-b border-gray-200 dark:border-gray-700">
                        <nav className="flex -mb-px overflow-x-auto">
                            {platforms.map((platform) => (
                                <button
                                    key={platform.id}
                                    onClick={() => setActiveTab(platform.id)}
                                    className={`flex items-center gap-2 px-6 py-4 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === platform.id
                                            ? 'border-blue-600 text-blue-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                                        }`}
                                >
                                    <span className="text-xl">{platform.icon}</span>
                                    {platform.name}
                                    {coding.platforms[platform.id]?.profileUrl && (
                                        <span className="ml-1 text-green-500">✓</span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Platform Content */}
                    <div className="p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`w-16 h-16 ${activePlatform.color} rounded-lg flex items-center justify-center text-3xl`}>
                                {activePlatform.icon}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {activePlatform.name}
                                </h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {coding.platforms[activeTab]?.profileUrl
                                        ? 'Profile connected'
                                        : 'Connect your profile'}
                                </p>
                            </div>
                        </div>

                        {/* Profile Fields */}
                        <div className="space-y-4 mb-6">
                            {activePlatform.fields.map((field) => (
                                <Input
                                    key={field.key}
                                    label={field.label}
                                    value={platformData[field.key] || ''}
                                    onChange={(e) => handleInputChange(field.key, e.target.value)}
                                    placeholder={field.placeholder}
                                />
                            ))}
                            <Button onClick={handleFetchProfile} variant="outline" className="w-full">
                                🔄 Fetch Profile Data
                            </Button>
                        </div>

                        {/* Metrics Section */}
                        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Metrics (Optional - Auto-fetched or Manual)
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activePlatform.metrics.map((metric) => (
                                    <div key={metric.key} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            {metric.icon} {metric.label}
                                        </label>
                                        <Input
                                            type="number"
                                            value={platformData.metrics?.[metric.key] || ''}
                                            onChange={(e) => handleMetricChange(metric.key, e.target.value)}
                                            placeholder="0"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Card */}
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">💡</span>
                        <div>
                            <h4 className="font-semibold text-blue-900 dark:text-blue-200 mb-1">
                                Why connect coding profiles?
                            </h4>
                            <p className="text-sm text-blue-800 dark:text-blue-300">
                                Our AI analyzes your coding activity patterns, problem-solving frequency,
                                and technical depth to recommend the best career paths and skill gaps.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                    <Button variant="outline" onClick={() => navigate('/academic')}>
                        ← Back to Academic
                    </Button>
                    <Button
                        onClick={() => navigate('/psychometric')}
                        disabled={completedPlatforms === 0}
                    >
                        Continue to Personality Test →
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default CodingPage;