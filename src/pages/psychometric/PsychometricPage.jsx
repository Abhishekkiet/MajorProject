import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const PsychometricPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
            <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
                <div className="text-6xl mb-6">🧠</div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Personality Assessment
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Complete a quick 5-minute personality test to help us understand your
                    strengths, work style, and career preferences.
                </p>

                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-8">
                    <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-3">
                        What we'll assess:
                    </h3>
                    <ul className="text-left space-y-2 text-sm text-blue-800 dark:text-blue-300">
                        <li>✓ Analytical thinking vs Creative thinking</li>
                        <li>✓ Leadership potential</li>
                        <li>✓ Teamwork preferences</li>
                        <li>✓ Technical aptitude</li>
                        <li>✓ Communication style</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <Button onClick={() => alert('Test coming soon!')} className="w-full" size="lg">
                        Start Test (5 min)
                    </Button>
                    <Button variant="outline" onClick={() => navigate('/profile')} className="w-full">
                        Skip for Now →
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default PsychometricPage;