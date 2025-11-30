import React, { useState, useEffect } from 'react';
import { getSubmissions } from '../services/api';
import Sidebar from '../components/sidebar/Sidebar';
import Button from '../components/Button';
import SubmissionCard from '../components/submission/SubmissionCard';

export default function Dashboard() {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = async () => {
        try {
            setLoading(true);
            const response = await getSubmissions();
            setSubmissions(response.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching submissions:', err);
            setError('Failed to fetch submissions');
        } finally {
            setLoading(false);
        }
    };

    // SubmissionCard now extracted to shared component

    return (
        <div className="min-h-screen bg-[#FFFFFD] flex">
            <Sidebar />
            <div className="ml-[345px] flex-1" style={{ padding: '51px' }}>
                <h1 className="text-[#000000] text-[38px] font-medium leading-[1.219]" style={{ marginBottom: '39px' }}>
                    Submission
                </h1>

                {loading && (
                    <div className="text-center py-20">
                        <p className="text-[#000000] text-lg">Loading submissions...</p>
                    </div>
                )}

                {error && (
                    <div className="text-center py-20">
                        <p className="text-red-600 text-lg">{error}</p>
                        <Button onClick={fetchSubmissions} className="mt-4" bgColor="bg-[#FFDA30]" textColor="text-[#000000]" padding="px-6 py-2" rounded="rounded-[5px]">
                            Retry
                        </Button>
                    </div>
                )}

                {!loading && !error && submissions.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-[#000000] text-lg">No submissions found</p>
                    </div>
                )}

                {!loading && !error && submissions.length > 0 && (
                    <div className="grid grid-cols-2 gap-[43px]">
                        {submissions.map((submission) => (
                            <SubmissionCard key={submission.id} submission={submission} />
                        ))}
                    </div>
                )}
                    
            </div>
        </div>
    );
}

