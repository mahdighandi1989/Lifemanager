import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

// Realigned 2026-12-30: preferences moved from localStorage (which never
// reached the sender) to GET/PUT /api/notifications/preferences. The old test
// asserted the removed localStorage toggle.
vi.mock('../../context/AuthContext', () => ({ useAuth: () => ({ token: null }) }));
const { get, put, post } = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn(), post: vi.fn() }));
vi.mock('../../lib/api', () => ({ default: { get, put, post } }));
vi.mock('../TelegramSettings', () => ({ default: () => null }));

import Notifications from '../Notifications';

const LABEL = 'ارسال ورود / تأیید ناموفق';
const SOUND = 'صدای ورود / تأیید ناموفق';
const status = (on) => ({
  ok: true,
  events: [{ key: 'verify_failed', label: 'ورود / تأیید ناموفق' }],
  priorities: ['low', 'normal', 'high', 'critical'],
  prefs: {
    min_priority: 'low',
    channels: { telegram: { enabled: true }, email: { enabled: false } },
    events: { verify_failed: on },
    sound: { verify_failed: true },
  },
});
const isOn = (name) => screen.getByRole('switch', { name }).getAttribute('aria-checked');

describe('Notification settings — server-backed verify_failed toggle', () => {
  beforeEach(() => {
    [get, put, post].forEach((f) => f.mockReset());
    get.mockResolvedValue({ data: status(true) });
  });

  test('shows the state the server returned, not a local default', async () => {
    get.mockResolvedValue({ data: status(false) });
    render(<Notifications />);
    await screen.findByRole('switch', { name: LABEL });
    expect(isOn(LABEL)).toBe('false');
    expect(screen.getByRole('switch', { name: SOUND })).toBeDisabled();
  });

  test('toggling sends only that event to the server and keeps its answer', async () => {
    put.mockResolvedValue({ data: { ok: true, prefs: status(false).prefs } });
    render(<Notifications />);
    fireEvent.click(await screen.findByRole('switch', { name: LABEL }));
    expect(put).toHaveBeenCalledWith('/notifications/preferences', { events: { verify_failed: false } });
    await waitFor(() => expect(isOn(LABEL)).toBe('false'));
  });

  test('a failed save puts the switch back and says so', async () => {
    put.mockRejectedValue(new Error('down'));
    render(<Notifications />);
    fireEvent.click(await screen.findByRole('switch', { name: LABEL }));
    expect(await screen.findByText('ذخیرهٔ تنظیمات ناموفق بود')).toBeInTheDocument();
    expect(isOn(LABEL)).toBe('true');
  });

  test('unreadable preferences are not drawn as «off»; retry loads them', async () => {
    get.mockRejectedValueOnce(new Error('down'));
    render(<Notifications />);
    const retry = await screen.findByText('تلاش دوباره');
    expect(screen.queryAllByRole('switch')).toHaveLength(0);
    fireEvent.click(retry);
    await screen.findByRole('switch', { name: LABEL });
    expect(isOn(LABEL)).toBe('true');
  });
});
