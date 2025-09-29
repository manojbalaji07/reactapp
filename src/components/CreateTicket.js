// src/components/CreateTicket.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTicket } from '../utils/api';
import { TICKET_PRIORITY } from '../utils/constants';

const CreateTicket = () => {
    const [formData, setFormData] = useState({
        subject: '',
        description: '',
        priority: '',
        createdBy: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Subject validation
        if (!formData.subject || formData.subject.length < 5 || formData.subject.length > 100) {
            newErrors.subject = '5-100 characters required';
        }

        // Description validation
        if (!formData.description || formData.description.length < 10 || formData.description.length > 1000) {
            newErrors.description = '10-1000 characters required';
        }

        // Priority validation
        if (!formData.priority) {
            newErrors.priority = 'Priority is required';
        }

        // CreatedBy validation
        if (!formData.createdBy || formData.createdBy.length < 2 || formData.createdBy.length > 50) {
            newErrors.createdBy = '2-50 characters required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);
            await createTicket(formData);
            navigate('/');
        } catch (error) {
            console.error('Error creating ticket:', error);
            setErrors({ submit: 'Failed to create ticket. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Ticket</h1>
                    <p className="text-gray-600">Submit a support request and we'll get back to you soon</p>
                </div>

                {/* Form Card */}
                <div className="card">
                    <div className="card-body">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Subject Field */}
                            <div className="form-group">
                                <label className="form-label required">
                                    📝 Subject
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    data-testid="subject-input"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className={`form-input ${errors.subject ? 'form-input-error' : ''}`}
                                    placeholder="Brief description of your issue"
                                />
                                {errors.subject && (
                                    <div className="form-error">{errors.subject}</div>
                                )}
                            </div>

                            {/* Description Field */}
                            <div className="form-group">
                                <label className="form-label required">
                                    📄 Description
                                </label>
                                <textarea
                                    name="description"
                                    data-testid="description-input"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="5"
                                    className={`form-input resize-y ${errors.description ? 'form-input-error' : ''}`}
                                    placeholder="Provide detailed information about your issue. Include steps to reproduce, expected behavior, and any error messages."
                                />
                                {errors.description && (
                                    <div className="form-error">{errors.description}</div>
                                )}
                                <div className="form-hint">
                                    {formData.description.length}/1000 characters
                                </div>
                            </div>

                            {/* Priority and Created By Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="form-group">
                                    <label className="form-label required">
                                        ⚡ Priority
                                    </label>
                                    <select
                                        name="priority"
                                        data-testid="priority-select"
                                        value={formData.priority}
                                        onChange={handleChange}
                                        className={`form-select ${errors.priority ? 'form-input-error' : ''}`}
                                    >
                                        <option value="">Select Priority Level</option>
                                        {Object.values(TICKET_PRIORITY).map(priority => {
                                            const priorityConfig = {
                                                HIGH: { icon: '🔴', label: 'High - Urgent' },
                                                MEDIUM: { icon: '🟡', label: 'Medium - Normal' },
                                                LOW: { icon: '🟢', label: 'Low - When possible' }
                                            };
                                            const config = priorityConfig[priority] || { icon: '', label: priority };
                                            return (
                                                <option key={priority} value={priority}>
                                                    {config.icon} {config.label}
                                                </option>
                                            );
                                        })}
                                    </select>
                                    {errors.priority && (
                                        <div className="form-error">{errors.priority}</div>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label required">
                                        👤 Your Name
                                    </label>
                                    <input
                                        type="text"
                                        name="createdBy"
                                        data-testid="createdBy-input"
                                        value={formData.createdBy}
                                        onChange={handleChange}
                                        className={`form-input ${errors.createdBy ? 'form-input-error' : ''}`}
                                        placeholder="Enter your full name"
                                    />
                                    {errors.createdBy && (
                                        <div className="form-error">{errors.createdBy}</div>
                                    )}
                                </div>
                            </div>

                            {/* Submit Error */}
                            {errors.submit && (
                                <div className="form-error-global">
                                    ⚠️ {errors.submit}
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 pt-4">
                                <button
                                    type="submit"
                                    data-testid="create-btn"
                                    disabled={loading}
                                    className={`btn btn-primary flex-1 ${loading ? 'btn-loading' : ''}`}
                                >
                                    {loading ? (
                                        <>
                                            <div className="spinner-sm"></div>
                                            Creating Ticket...
                                        </>
                                    ) : (
                                        <>
                                            🎫 Create Ticket
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/tickets')}
                                    className="btn btn-secondary"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Help Text */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    Need immediate help? Contact us at{' '}
                    <a href="mailto:support@company.com" className="text-primary-600 hover:text-primary-700">
                        support@company.com
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CreateTicket;