import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('M2 Frontend Prototype', () => {
  it('renders landing page with brand title', () => {
    render(<App />);
    expect(screen.getByText(/SaaS Platform/i)).toBeInTheDocument();
  });
});
