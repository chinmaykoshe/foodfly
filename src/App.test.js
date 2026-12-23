import { render, screen } from '@testing-library/react';
import App from './App';

test('renders FoodFly landing page', () => {
  render(<App />);
  expect(screen.getByText(/Crave it/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Order Now/i).length).toBeGreaterThan(0);
});
