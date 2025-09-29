import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import TicketList from '../components/TicketList';
import CreateTicket from '../components/CreateTicket';
import * as api from '../utils/api';

jest.mock('../utils/api');

const mockTickets = [
  {
    id: 2,
    subject: 'Login issue',
    description: 'Cannot login',
    status: 'OPEN',
    priority: 'HIGH',
    createdBy: 'A',
    createdAt: '2023-07-20T10:00:00',
    updatedAt: '2023-07-20T10:00:00',
    responses: []
  },
  {
    id: 1,
    subject: 'Page not working',
    description: 'Error occurs',
    status: 'RESOLVED',
    priority: 'LOW',
    createdBy: 'B',
    createdAt: '2023-07-19T09:00:00',
    updatedAt: '2023-07-19T09:00:00',
    responses: []
  }
];

describe('TicketList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    api.getTickets = jest.fn();
    api.getTicketById = jest.fn();
    api.getResponsesForTicket = jest.fn();
    api.addResponseToTicket = jest.fn();
    api.createTicket = jest.fn();
  });

  // TicketList Tests
  test('State_ticketListRendering', async () => {
    api.getTickets.mockResolvedValueOnce(mockTickets);
    render(<MemoryRouter><TicketList /></MemoryRouter>);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
    await screen.findByText('Login issue');
    expect(screen.getAllByRole('row')).toHaveLength(3);
  });

  test('Form_ticketSorting', async () => {
    api.getTickets.mockResolvedValueOnce(mockTickets);
    render(<MemoryRouter><TicketList /></MemoryRouter>);
    await screen.findByText('Login issue');
    fireEvent.change(screen.getByTestId('sort-by-select'), { target: { value: 'priority' } });
    await waitFor(() => {
      const sortedRows = screen.getAllByRole('row');
      expect(sortedRows[1]).toHaveTextContent('Page not working');
      expect(sortedRows[2]).toHaveTextContent('Login issue');
    });
    fireEvent.click(screen.getByTestId('sort-direction'));
    await waitFor(() => {
      const sortedRows = screen.getAllByRole('row');
      expect(sortedRows[1]).toHaveTextContent('Login issue');
    });
  });

  test('State_loadingState', async () => {
    api.getTickets.mockResolvedValueOnce([]);
    render(<MemoryRouter><TicketList /></MemoryRouter>);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument();
    });
  });

  test('ErrorHandling_noTicketsFound', async () => {
    api.getTickets.mockResolvedValueOnce([]);
    render(<MemoryRouter><TicketList /></MemoryRouter>);
    await screen.findByText(/No tickets found/i);
  });

  test('Routes_clickTicketRow navigates to detail', async () => {
    api.getTickets.mockResolvedValueOnce(mockTickets);
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<TicketList />} />
          <Route path="/tickets/:id" element={<div>Ticket Detail Page</div>} />
        </Routes>
      </MemoryRouter>
    );
    await screen.findByText('Login issue');
    fireEvent.click(screen.getByText('Login issue'));
    await screen.findByText('Ticket Detail Page');
  });

  

  test('State_statusColorChip is styled correctly', async () => {
    api.getTickets.mockResolvedValueOnce(mockTickets);
    render(<MemoryRouter><TicketList /></MemoryRouter>);
    await screen.findByText('Login issue');
    expect(screen.getByTestId('ticket-status-1')).toHaveTextContent('RESOLVED');
    expect(screen.getByTestId('ticket-status-2')).toHaveTextContent('OPEN');
  });

 

  test('Axios_api error fallback', async () => {
    api.getTickets.mockRejectedValueOnce(new Error('API failed'));
    render(<MemoryRouter><TicketList /></MemoryRouter>);
    await waitFor(() => {
      expect(screen.getByText(/Failed to load tickets/i)).toBeInTheDocument();
    });
  });

  // CreateTicket Tests
  test('Form_ticketCreationForm submits correctly', async () => {
    api.createTicket.mockResolvedValueOnce({});
    render(<MemoryRouter><CreateTicket /></MemoryRouter>);
    fireEvent.change(screen.getByTestId('subject-input'), { target: { value: 'My issue' } });
    fireEvent.change(screen.getByTestId('description-input'), { target: { value: 'A sample description for test' } });
    fireEvent.change(screen.getByTestId('priority-select'), { target: { value: 'HIGH' } });
    fireEvent.change(screen.getByTestId('createdBy-input'), { target: { value: 'Tom' } });
    fireEvent.click(screen.getByTestId('create-btn'));
    expect(await screen.findByText('Creating...')).toBeInTheDocument();
    await waitFor(() => expect(api.createTicket).toHaveBeenCalled());
  });

  test('Form_CreateTicket form validation shows errors', async () => {
    api.createTicket.mockResolvedValueOnce({});
    render(<MemoryRouter><CreateTicket /></MemoryRouter>);
    fireEvent.click(screen.getByTestId('create-btn'));
    await screen.findByText(/5-100 characters required/);

    fireEvent.change(screen.getByTestId('subject-input'), { target: { value: 'ab' } });
    fireEvent.click(screen.getByTestId('create-btn'));
    await screen.findByText(/5-100 characters required/);

    fireEvent.change(screen.getByTestId('description-input'), { target: { value: 'short' } });
    fireEvent.click(screen.getByTestId('create-btn'));
    await screen.findByText(/10-1000 characters required/);

    fireEvent.change(screen.getByTestId('createdBy-input'), { target: { value: 'u' } });
    fireEvent.click(screen.getByTestId('create-btn'));
    await screen.findByText(/2-50 characters required/);
  });
});
