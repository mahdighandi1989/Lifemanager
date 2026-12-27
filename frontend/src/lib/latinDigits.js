/**
 * Persian/Arabic digits in `<input type="number">`.
 *
 * Browsers accept only ASCII digits in number fields: «۱۲٫۵» typed with a Persian
 * keyboard is dropped silently, so the field stays empty and the form saves nothing.
 * One document-level listener covers every number field, present and future. Text
 * fields are left alone.
 */
export function toLatinNumber(text) {
  return String(text)
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x6f0))
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x660))
    .replace(/٫/g, '.')
    .replace(/٬/g, '')
    .replace(/−/g, '-')
}

const isNumberField = (el) => el && el.tagName === 'INPUT' && el.type === 'number'

export function installLatinDigits(doc = document) {
  const insert = (text) => doc.execCommand('insertText', false, text.trim())

  const onBeforeInput = (e) => {
    if (!isNumberField(e.target) || !e.cancelable || e.defaultPrevented) return
    const raw = e.data ?? e.dataTransfer?.getData('text/plain') ?? ''
    const latin = toLatinNumber(raw)
    if (!raw || latin === raw) return
    e.preventDefault()
    // The learning-architecture page has a listener of its own for its standalone
    // build; without this the same digit would be inserted twice there.
    e.stopImmediatePropagation()
    insert(latin)
  }

  // Touch keyboards deliver text through a composition, whose beforeinput cannot be
  // cancelled: the browser discards the foreign digits, so insert them once it ends.
  const onCompositionEnd = (e) => {
    if (!isNumberField(e.target) || !e.data) return
    const latin = toLatinNumber(e.data)
    if (latin === e.data) return
    e.stopImmediatePropagation()
    insert(latin)
  }

  doc.addEventListener('beforeinput', onBeforeInput, true)
  doc.addEventListener('compositionend', onCompositionEnd, true)
  return () => {
    doc.removeEventListener('beforeinput', onBeforeInput, true)
    doc.removeEventListener('compositionend', onCompositionEnd, true)
  }
}
