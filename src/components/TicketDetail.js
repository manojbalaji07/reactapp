// src/components/TicketDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicketById, getResponsesForTicket, addResponseToTicket, updateTicketStatus } from '../utils/api';
import { STATUS_COLORS, TICKET_STATUS } from '../utils/constants';

const TicketDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [responses, setResponses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newResponse, setNewResponse] = useState({
        message: '',
        respondedBy: ''
    });
    const [responseLoading, setResponseLoading] = useState(false);
    const [statusLoading, setStatusLoading] = useState(false);

    useEffect(() => {
        loadTicketData();
    }, [id]);

    const loadTicketData = async () => {
        try {
            setLoading(true);
            const [ticketData, responsesData] = await Promise.all([
                getTicketById(id),
                getResponsesForTicket(id)
            ]);
            setTicket(ticketData);
            setResponses(responsesData);
            setError(null);
        } catch (err) {
            setError('Failed to load ticket details');
            console.error('Error loading ticket:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleResponseSubmit = async (e) => {
        e.preventDefault();
        if (!newResponse.message.trim() || !newResponse.respondedBy.trim()) {
            return;
        }

        try {
            setResponseLoading(true);
            await addResponseToTicket(id, newResponse);
            setNewResponse({ message: '', respondedBy: '' });
            await loadTicketData(); // Reload to get updated ticket and responses
        } catch (error) {
            console.error('Error adding response:', error);
        } finally {
            setResponseLoading(false);
        }
    };

    const handleStatusUpdate = async (newStatus) => {
        try {
            setStatusLoading(true);
            await updateTicketStatus(id, newStatus);
            await loadTicketData(); // Reload to get updated ticket
        } catch (error) {
            console.error('Error updating status:', error);
        } finally {
            setStatusLoading(false);
        }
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

    const StatusChip = ({ status }) => (
        <span
            style={{
                backgroundColor: STATUS_COLORS[status],
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold'
            }}
        >
            {status}
        </span>
    );

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return (
            <div>
                <div>[Error - You need to specify the message]</div>
                <button onClick={() => navigate('/')}>Back to Tickets</button>
            </div>
        );
    }

    if (!ticket) {
        return (
            <div>
                <div>Ticket not found</div>
                <button onClick={() => navigate('/')}>Back to Tickets</button>
            </div>
        );
    }

    const sortedResponses = [...responses].sort((a, b) =>
        new Date(b.respondedAt) - new Date(a.respondedAt)
    );

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '20px' }}>
                <button onClick={() => navigate('/')} style={{ marginBottom: '10px' }}>
                    ← Back to Tickets
                </button>
                <h1>Ticket Details</h1>
            </div>

            {/* Ticket Information */}
            <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '20px', marginBottom: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                    <div><strong>Ticket ID:</strong> {ticket.id}</div>
                    <div><strong>Priority:</strong> {ticket.priority}</div>
                    <div><strong>Status:</strong> <StatusChip status={ticket.status} /></div>
                    <div><strong>Created By:</strong> {ticket.createdBy}</div>
                    <div><strong>Created At:</strong> {formatDate(ticket.createdAt)}</div>
                    <div><strong>Updated At:</strong> {formatDate(ticket.updatedAt)}</div>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <strong>Subject:</strong>
                    <div style={{ marginTop: '5px' }}>{ticket.subject}</div>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <strong>Description:</strong>
                    <div style={{ marginTop: '5px', whiteSpace: 'pre-wrap' }}>{ticket.description}</div>
                </div>

                {/* Status Update */}
                <div style={{ marginTop: '15px' }}>
                    <strong>Update Status:</strong>
                    <select
                        value={ticket.status}
                        onChange={(e) => handleStatusUpdate(e.target.value)}
                        disabled={statusLoading}
                        style={{ marginLeft: '10px', padding: '5px' }}
                    >
                        {Object.values(TICKET_STATUS).map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                    {statusLoading && <span style={{ marginLeft: '10px' }}>Updating...</span>}
                </div>
            </div>

            {/* Add Response Form */}
            <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '20px', marginBottom: '20px' }}>
                <h3>Add Response</h3>
                <form onSubmit={handleResponseSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Response Message:</label>
                        <textarea
                            value={newResponse.message}
                            onChange={(e) => setNewResponse({ ...newResponse, message: e.target.value })}
                            rows="4"
                            required
                            style={{
                                width: '100%',
                                padding: '8px',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                resize: 'vertical'
                            }}
                            placeholder="Enter your response..."
                        />
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Responded By:</label>
                        <input
                            type="text"
                            value={newResponse.respondedBy}
                            onChange={(e) => setNewResponse({ ...newResponse, respondedBy: e.target.value })}
                            required
                            style={{
                                width: '100%',
                                padding: '8px',
                                border: '1px solid #ddd',
                                borderRadius: '4px'
                            }}
                            placeholder="Enter your name..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={responseLoading || !newResponse.message.trim() || !newResponse.respondedBy.trim()}
                        style={{
                            backgroundColor: responseLoading ? '#ccc' : '#007bff',
                            color: 'white',
                            padding: '8px 16px',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: responseLoading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {responseLoading ? 'Adding...' : 'Add Response'}
                    </button>
                </form>
            </div>

            {/* Responses List */}
            <div style={{ border: '1px solid #ddd', borderRadius: '4px', padding: '20px' }}>
                <h3>Responses ({responses.length})</h3>
                {sortedResponses.length === 0 ? (
                    <p>No responses yet.</p>
                ) : (
                    <div>
                        {sortedResponses.map((response, index) => (
                            <div
                                key={response.id}
                                style={{
                                    border: '1px solid #eee',
                                    borderRadius: '4px',
                                    padding: '15px',
                                    marginBottom: index < sortedResponses.length - 1 ? '10px' : '0',
                                    backgroundColor: '#f9f9f9'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                    <strong>{response.respondedBy}</strong>
                                    <span style={{ color: '#666', fontSize: '14px' }}>
                                        {formatDate(response.respondedAt)}
                                    </span>
                                </div>
                                <div style={{ whiteSpace: 'pre-wrap' }}>{response.message}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TicketDetail;