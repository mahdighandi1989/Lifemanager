import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';

// Realigned 2026-12-30: the chrome reads the auth state; the old test rendered
// it without one and died before its first assertion.
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ isAuthenticated: true, user: { username: 'owner' }, token: null, logout: () => {} }),
}));
vi.mock('../../lib/api', () => {
  const ok = () => Promise.resolve({ data: [] });
  return { default: { get: vi.fn(ok), post: vi.fn(ok), put: vi.fn(ok), delete: vi.fn(ok) } };
});

import Layout from '../Layout';

const renderAt = (path) => render(
  <MemoryRouter initialEntries={[path]}><Layout><div>Test Content</div></Layout></MemoryRouter>,
);

describe('Layout', () => {
  test('puts header, sidebar and footer around the page', () => {
    renderAt('/tasks');
    ['header', 'sidebar', 'footer'].forEach((id) => expect(screen.getByTestId(id)).toBeInTheDocument());
    expect(screen.getByText('Test Content').closest('main')).not.toBeNull();
  });

  test('marks the page with its route PATTERN, so an inspection sheet can name it', () => {
    renderAt('/lists/5');
    const main = screen.getByText('Test Content').closest('main');
    expect(main).toHaveAttribute('data-report-surface', '/lists/:listId');
    expect(main.getAttribute('data-report-surface-label')).not.toBe('');
  });
});
