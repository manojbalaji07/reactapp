// src/components/TicketList.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTickets } from '../utils/api';
import { STATUS_COLORS } from '../utils/constants';

const TicketList = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortDirection, setSortDirection] = useState('desc');
    const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'
    const navigate = useNavigate();

    useEffect(() => {
        loadTickets();
    }, []);

    const loadTickets = async () => {
        try {
            setLoading(true);
            setError(null);
            const ticketData = await getTickets();
            setTickets(ticketData);
        } catch (err) {
            console.error('Error loading tickets:', err);
            setError('Failed to load tickets');
            setTickets([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortDirection('asc');
        }
    };

    const sortedTickets = [...tickets].sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];

        if (sortBy === 'createdAt') {
            aValue = new Date(aValue);
            bValue = new Date(bValue);
        }

        if (sortBy === 'priority') {
            const priorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
            aValue = priorityOrder[aValue];
            bValue = priorityOrder[bValue];
        }

        if (aValue < bValue) {
            return sortDirection === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
            return sortDirection === 'asc' ? 1 : -1;
        }
        return 0;
    });

    const handleTicketClick = (ticketId) => {
        navigate(`/tickets/${ticketId}`);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
    };

    const formatDateShort = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Today';
        if (diffDays === 2) return 'Yesterday';
        if (diffDays <= 7) return `${diffDays - 1} days ago`;
        
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
        });
    };

    const StatusChip = ({ status, ticketId }) => {
        const getStatusConfig = (status) => {
            switch (status) {
                case 'OPEN':
                    return { color: 'badge-error', icon: '🔴' };
                case 'IN_PROGRESS':
                    return { color: 'badge-warning', icon: '🟡' };
                case 'RESOLVED':
                    return { color: 'badge-success', icon: '🟢' };
                case 'CLOSED':
                    return { color: 'badge-info', icon: '⚫' };
                default:
                    return { color: 'badge-info', icon: '⚪' };
            }
        };

        const config = getStatusConfig(status);
        
        return (
            <span
                data-testid={`ticket-status-${ticketId}`}
                className={`badge ${config.color}`}
            >
                <span className="status-icon">{config.icon}</span>
                {status.replace('_', ' ')}
            </span>
        );
    };

    const PriorityChip = ({ priority }) => {
        const getPriorityConfig = (priority) => {
            switch (priority) {
                case 'HIGH':
                    return { color: 'badge-error', icon: '⬆️' };
                case 'MEDIUM':
                    return { color: 'badge-warning', icon: '➡️' };
                case 'LOW':
                    return { color: 'badge-info', icon: '⬇️' };
                default:
                    return { color: 'badge-info', icon: '➡️' };
            }
        };

        const config = getPriorityConfig(priority);
        
        return (
            <span className={`badge ${config.color}`}>
                <span className="priority-icon">{config.icon}</span>
                {priority}
            </span>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="loading-spinner">
                    <div className="spinner-ring"></div>
                    <span className="ml-3 text-gray-600 font-medium">Loading tickets...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto mt-8">
                <div className="card">
                    <div className="card-body text-center">
                        <div className="text-red-500 text-4xl mb-4">⚠️</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load tickets</h3>
                        <p className="text-gray-600 mb-4">There was an error loading the ticket data.</p>
                        <button 
                            onClick={loadTickets}
                            className="btn btn-primary"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (tickets.length === 0) {
        return (
            <div className="max-w-2xl mx-auto mt-8">
                <div className="card">
                    <div className="card-body text-center">
                        <div className="text-gray-400 text-4xl mb-4">📋</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No tickets found</h3>
                        <p className="text-gray-600 mb-4">Get started by creating your first support ticket.</p>
                        <button 
                            onClick={() => navigate('/tickets/new')}
                            className="btn btn-primary"
                        >
                            Create First Ticket
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto mt-8">
                <div className="card">
                    <div className="card-body text-center">
                        <div className="text-red-500 text-4xl mb-4">⚠️</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load tickets</h3>
                        <p className="text-gray-600 mb-4">There was an error loading the ticket data.</p>
                        <button 
                            onClick={loadTickets}
                            className="btn btn-primary"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (tickets.length === 0) {
        return (
            <div className="max-w-2xl mx-auto mt-8">
                <div className="card">
                    <div className="card-body text-center">
                        <div className="text-gray-400 text-4xl mb-4">📋</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No tickets found</h3>
                        <p className="text-gray-600 mb-4">Get started by creating your first support ticket.</p>
                        <button 
                            onClick={() => navigate('/tickets/new')}
                            className="btn btn-primary"
                        >
                            Create First Ticket
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header Section */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Support Tickets</h1>
                        <p className="text-gray-600">Manage and track your support requests</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* View Mode Toggle */}
                        <div className="flex bg-gray-100 rounded-lg p-1">
                            <button
                                onClick={() => setViewMode('cards')}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                    viewMode === 'cards'
                                        ? 'bg-white text-gray-900 shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                📋 Cards
                            </button>
                            <button
                                onClick={() => setViewMode('table')}
                                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                                    viewMode === 'table'
                                        ? 'bg-white text-gray-900 shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                📊 Table
                            </button>
                        </div>
                        
                        <button
                            onClick={() => navigate('/tickets/new')}
                            className="btn btn-primary"
                        >
                            ➕ New Ticket
                        </button>
                    </div>
                </div>
            </div>

            {/* Controls Section */}
            <div className="card mb-6">
                <div className="card-body">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Sort by
                            </label>
                            <div className="flex gap-2">
                                <select
                                    data-testid="sort-by-select"
                                    value={sortBy}
                                    onChange={(e) => handleSort(e.target.value)}
                                    className="form-select"
                                    style={{ minWidth: '180px' }}
                                >
                                    <option value="createdAt">📅 Created Date</option>
                                    <option value="priority">⚡ Priority</option>
                                    <option value="status">🔄 Status</option>
                                    <option value="subject">📝 Subject</option>
                                </select>
                                <button
                                    data-testid="sort-direction"
                                    onClick={() => setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')}
                                    className="btn btn-secondary px-3"
                                    title={`Sort ${sortDirection === 'asc' ? 'Descending' : 'Ascending'}`}
                                >
                                    {sortDirection === 'asc' ? '⬆️' : '⬇️'}
                                </button>
                            </div>
                        </div>
                        
                        <div className="text-sm text-gray-600">
                            Showing {sortedTickets.length} ticket{sortedTickets.length !== 1 ? 's' : ''}
                        </div>
                    </div>
                </div>
            </div>

            {/* Tickets Display */}
            {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedTickets.map((ticket, index) => (
                        <div
                            key={ticket.id}
                            onClick={() => handleTicketClick(ticket.id)}
                            className="card cursor-pointer fade-in ticket-card-hover"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="card-header">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-900 truncate mb-1">
                                            #{ticket.id} {ticket.subject}
                                        </h3>
                                        <p className="text-sm text-gray-600 line-clamp-2">
                                            {ticket.description}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-2 mb-3">
                                    <StatusChip status={ticket.status} ticketId={ticket.id} />
                                    <PriorityChip priority={ticket.priority} />
                                </div>
                            </div>
                            
                            <div className="card-footer">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <span>👤</span>
                                        <span>{ticket.createdBy}</span>
                                    </div>
                                    <div className="text-gray-500">
                                        {formatDateShort(ticket.createdAt)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Subject
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Priority
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Created By
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Created At
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {sortedTickets.map((ticket) => (
                                    <tr
                                        key={ticket.id}
                                        onClick={() => handleTicketClick(ticket.id)}
                                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            #{ticket.id}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            <div className="max-w-xs truncate">{ticket.subject}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <StatusChip status={ticket.status} ticketId={ticket.id} />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <PriorityChip priority={ticket.priority} />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {ticket.createdBy}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {formatDate(ticket.createdAt)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};
export default TicketList;