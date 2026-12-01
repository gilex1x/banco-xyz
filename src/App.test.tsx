import { render, screen } from '@testing-library/react';
import App from './app/App';

describe('App initial render test', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText("Get started")).toBeInTheDocument();
  });
});