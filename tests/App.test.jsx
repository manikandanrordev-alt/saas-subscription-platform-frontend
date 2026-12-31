import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('M2 Frontend Prototype', () => {
  it('renders landing page with official project title', () => {
    render(<App />);
    expect(screen.getByText(/Subscription-Based SaaS Management Platform/i)).toBeInTheDocument();
  });
});
