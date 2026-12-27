import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { installLatinDigits, toLatinNumber } from '../latinDigits'

describe('toLatinNumber', () => {
  it('converts Persian and Arabic digits, decimal and thousands marks', () => {
    expect(toLatinNumber('۱۲٫۵')).toBe('12.5')
    expect(toLatinNumber('٤٢')).toBe('42')
    expect(toLatinNumber('−۱٬۲۰۰')).toBe('-1200')
    expect(toLatinNumber('3.5')).toBe('3.5')
  })
})

describe('installLatinDigits', () => {
  let uninstall
  let number
  let text

  // jsdom has no execCommand and no number-field editing; the real typing path is
  // checked in Chromium. Here: which events are taken over, and with what text.
  beforeEach(() => {
    document.execCommand = vi.fn()
    document.body.innerHTML = '<input id="n" type="number"><input id="t" type="text">'
    number = document.getElementById('n')
    text = document.getElementById('t')
    uninstall = installLatinDigits()
  })
  afterEach(() => {
    uninstall()
    delete document.execCommand
    document.body.innerHTML = ''
  })

  const fire = (el, type, data, cancelable = true) => {
    const e = new Event(type, { bubbles: true, cancelable })
    e.data = data
    el.dispatchEvent(e)
    return e
  }

  it('replaces a typed Persian digit in a number field, once', () => {
    const second = vi.fn()
    document.addEventListener('beforeinput', second, true)
    const e = fire(number, 'beforeinput', '۷')
    document.removeEventListener('beforeinput', second, true)
    expect(e.defaultPrevented).toBe(true)
    expect(document.execCommand.mock.calls).toEqual([['insertText', false, '7']])
    expect(second).not.toHaveBeenCalled()
  })

  it('inserts the digits of a finished composition (touch keyboards)', () => {
    fire(number, 'beforeinput', '۱۲', false)
    expect(document.execCommand).not.toHaveBeenCalled()
    fire(number, 'compositionend', '۱۲')
    expect(document.execCommand.mock.calls).toEqual([['insertText', false, '12']])
  })

  it('leaves ASCII digits and text fields to the browser', () => {
    expect(fire(number, 'beforeinput', '7').defaultPrevented).toBe(false)
    expect(fire(text, 'beforeinput', '۷').defaultPrevented).toBe(false)
    fire(number, 'compositionend', '7')
    fire(text, 'compositionend', '۷')
    expect(document.execCommand).not.toHaveBeenCalled()
  })
})
