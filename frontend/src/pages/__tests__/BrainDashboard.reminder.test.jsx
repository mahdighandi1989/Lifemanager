import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import api from '../../lib/api'
import BrainDashboard from '../BrainDashboard'

vi.mock('../../lib/api', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const reminder = { enabled: true, silent: false, weekday: 0, hour: 8, refollow_hours: 6 }

describe('BrainDashboard reminder numbers', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    api.get.mockResolvedValue({ data: { sections: [], reminder } })
    api.put.mockImplementation((_url, partial) => Promise.resolve({ data: { reminder: { ...reminder, ...partial } } }))
  })

  it('saves once, when the field is left — never the empty or half-typed value', async () => {
    render(<MemoryRouter><BrainDashboard /></MemoryRouter>)
    const field = await screen.findByLabelText(/یادآوری مجدد/)
    fireEvent.change(field, { target: { value: '' } })
    fireEvent.blur(field)
    expect(api.put).not.toHaveBeenCalled()
    expect(field.value).toBe('6')

    fireEvent.change(field, { target: { value: '1' } })
    fireEvent.change(field, { target: { value: '12' } })
    expect(api.put).not.toHaveBeenCalled()
    fireEvent.blur(field)
    await waitFor(() => expect(api.put.mock.calls).toEqual([['/brain/reminder', { refollow_hours: 12 }]]))
    await waitFor(() => expect(screen.getByLabelText(/یادآوری مجدد/).value).toBe('12'))
  })
})
