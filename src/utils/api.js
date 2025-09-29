// src/utils/api.js
const API_BASE_URL = 'http://localhost:8080/api';

// Get all tickets
export const getTickets = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets`);
    if (!response.ok) {
      throw new Error('Failed to fetch tickets');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Get ticket by ID
export const getTicketById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch ticket');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Create new ticket
export const createTicket = async (ticketData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ticketData),
    });
    if (!response.ok) {
      throw new Error('Failed to create ticket');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Update ticket status
export const updateTicketStatus = async (id, status) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      throw new Error('Failed to update ticket status');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Get responses for a ticket
export const getResponsesForTicket = async (ticketId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}/responses`);
    if (!response.ok) {
      throw new Error('Failed to fetch responses');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

// Add response to ticket
export const addResponseToTicket = async (ticketId, responseData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tickets/${ticketId}/responses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(responseData),
    });
    if (!response.ok) {
      throw new Error('Failed to add response');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};