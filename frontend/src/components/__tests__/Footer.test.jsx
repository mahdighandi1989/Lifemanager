import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, test, vi } from 'vitest';

// Realigned 2026-12-30: the footer reads the auth state and carries the
// login/register links, so it needs a router and an auth answer. The old test
// rendered it bare and died before its first assertion.
const auth = vi.hoisted(() => ({ isAuthenticated: false }));
vi.mock('../../context/AuthContext', () => ({ useAuth: () => auth }));

import Footer from '../Footer';

const renderFooter = () => render(<MemoryRouter><Footer /></MemoryRouter>);

describe('Footer Component', () => {
  afterEach(() => { auth.isAuthenticated = false; });

  test('renders the copyright line with the current year', () => {
    renderFooter();
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} LifeManager`, 'i'))).toBeInTheDocument();
  });

  test('signed out: login and register are reachable from the footer', () => {
    renderFooter();
    expect(screen.getByTestId('footer-login-link')).toHaveAttribute('href', '/login');
    expect(screen.getByTestId('footer-register-link')).toHaveAttribute('href', '/register');
  });

  test('signed in: login and register are gone', () => {
    auth.isAuthenticated = true;
    renderFooter();
    expect(screen.queryByTestId('footer-login-link')).toBeNull();
    expect(screen.queryByTestId('footer-register-link')).toBeNull();
  });
});
