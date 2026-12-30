import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, test, vi } from 'vitest';

// Realigned 2026-12-30 to the 2026-07-21 nav consolidation: the desktop header
// deliberately lost its English Dashboard/Projects/Tasks row (the Persian
// Sidebar is the desktop nav); below md the header's menu carries every
// Sidebar link. The old test asserted the removed row and died in setup.
const auth = vi.hoisted(() => ({ isAuthenticated: true, user: { username: 'owner' }, logout: vi.fn() }));
vi.mock('../../context/AuthContext', () => ({ useAuth: () => auth }));
vi.mock('../../lib/api', () => ({ default: { get: vi.fn(() => Promise.resolve({ data: [] })) } }));

import Header from '../Header';
import { LINKS } from '../Sidebar';

function Where() { return <div data-testid="where">{useLocation().pathname}</div>; }
const renderHeader = () => render(<MemoryRouter initialEntries={['/budget']}><Header /><Where /></MemoryRouter>);

describe('Header Component', () => {
  beforeEach(() => { auth.isAuthenticated = true; auth.logout.mockClear(); });

  test('the brand links home', () => {
    renderHeader();
    expect(screen.getByText('Lifemanager').closest('a')).toHaveAttribute('href', '/');
  });

  test('the mobile menu reaches every Sidebar destination and the notifications page', () => {
    renderHeader();
    expect(screen.queryByTestId('mobile-menu')).toBeNull();
    fireEvent.click(screen.getByTestId('mobile-menu-button'));
    const hrefs = [...screen.getByTestId('mobile-menu').querySelectorAll('a')].map((a) => a.getAttribute('href'));
    const wanted = LINKS.filter((l) => l.to).map((l) => l.to);
    expect(wanted.length).toBeGreaterThan(5);
    expect(hrefs).toEqual(expect.arrayContaining([...wanted, '/notifications']));
  });

  test('logout signs out and goes to /login', () => {
    renderHeader();
    fireEvent.click(screen.getByTestId('logout-button'));
    expect(auth.logout).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('where')).toHaveTextContent('/login');
  });

  test('signed out: login and register, no menu and no logout', () => {
    auth.isAuthenticated = false;
    renderHeader();
    expect(screen.getByTestId('login-link')).toHaveAttribute('href', '/login');
    expect(screen.getByTestId('register-link')).toHaveAttribute('href', '/register');
    expect(screen.queryByTestId('mobile-menu-button')).toBeNull();
    expect(screen.queryByTestId('logout-button')).toBeNull();
  });
});
