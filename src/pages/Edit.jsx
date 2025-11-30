import React, { useState, useEffect } from 'react';
import { getSubmissions, updateSubmission, deleteSubmission } from '../services/api';
import Sidebar from '../components/sidebar/Sidebar';
import Button from '../components/Button';
import SubmissionCard from '../components/submission/SubmissionCard';

export default function Edit() {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});
    const [success, setSuccess] = useState('');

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

    const handleEdit = (submission) => {
        setEditingId(submission.id);
        setEditData({
            fullName: submission.fullName || '',
            phone: submission.phone || '',
            email: submission.email || '',
            additionalInfo: submission.additionalInfo || '',
            roles: submission.roles || '',
            budget: submission.budget || '',
            talents: submission.talents || '',
            persona: submission.persona || '',
        });
        setSuccess('');
    };

    const handleInputChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value,
        });
    };

    const handleUpdate = async (id) => {
        try {
            await updateSubmission(id, editData);
            setSuccess('Submission updated successfully!');
            setEditingId(null);
            fetchSubmissions();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error('Error updating submission:', err);
            setError('Failed to update submission');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this submission?')) {
            try {
                await deleteSubmission(id);
                setSuccess('Submission deleted successfully!');
                fetchSubmissions();
                setTimeout(() => setSuccess(''), 3000);
            } catch (err) {
                console.error('Error deleting submission:', err);
                setError('Failed to delete submission');
            }
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditData({});
        setSuccess('');
    };

    // Using shared SubmissionCard component now

    return (
        <div className="min-h-screen bg-[#FFFFFD] flex">
            <Sidebar />
            <div className="ml-[345px] flex-1" style={{ padding: '51px' }}>
                <h1 className="text-[#000000] text-[38px] font-medium leading-[1.219]" style={{ marginBottom: '39px' }}>
                    Edit Submission
                </h1>

                {success && (
                    <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-[5px]">
                        {success}
                    </div>
                )}

                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-[5px]">
                        {error}
                    </div>
                )}

                {loading && (
                    <div className="text-center py-20">
                        <p className="text-[#000000] text-lg">Loading submissions...</p>
                    </div>
                )}

                {!loading && !error && submissions.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-[#000000] text-lg">No submissions found</p>
                    </div>
                )}

                {!loading && !error && submissions.length > 0 && (
                    <div className="grid grid-cols-2  gap-[43px]">
                        {submissions.map((submission) => {
                            const isEditing = editingId === submission.id;
                            return (
                                <SubmissionCard
                                    key={submission.id}
                                    submission={submission}
                                    editable
                                    isEditing={isEditing}
                                    editData={editData}
                                    onChange={handleInputChange}
                                    onEdit={() => handleEdit(submission)}
                                    onSave={() => handleUpdate(submission.id)}
                                    onCancel={handleCancel}
                                    onDelete={() => handleDelete(submission.id)}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

