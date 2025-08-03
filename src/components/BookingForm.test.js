import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

test('renders the booking form', () => {
  render(<BookingForm onSubmit={() => {}} />);
  expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
});

test('shows error messages for empty fields', () => {
  render(<BookingForm onSubmit={() => {}} />);
  fireEvent.click(screen.getByText(/book/i));
  expect(screen.getAllByRole('alert').length).toBeGreaterThan(0);
});
