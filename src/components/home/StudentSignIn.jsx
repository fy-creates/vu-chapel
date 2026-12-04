import { useId, useState } from 'react'

const COPY = {
  required: 'Enter your matriculation number to continue.',
  unavailable:
    'Student sign-in is not connected yet. It will be switched on once the CSIS integration is ready.',
}

export default function StudentSignIn() {
  const fieldId = useId()
  const messageId = `${fieldId}-message`

  const [matricNumber, setMatricNumber] = useState('')
  const [feedback, setFeedback] = useState(null) // { kind: 'error' | 'info', text }

  function handleChange(event) {
    setMatricNumber(event.target.value)
    if (feedback) setFeedback(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!matricNumber.trim()) {
      setFeedback({ kind: 'error', text: COPY.required })
      return
    }

    setFeedback({ kind: 'info', text: COPY.unavailable })
  }

  const hasError = feedback?.kind === 'error'

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 sm:mt-8">
      <label htmlFor={fieldId} className="mb-2 block text-sm font-semibold text-ink">
        Matriculation number
      </label>

      <input
        id={fieldId}
        name="matricNumber"
        type="text"
        value={matricNumber}
        onChange={handleChange}
        autoComplete="username"
        spellCheck={false}
        aria-invalid={hasError || undefined}
        aria-describedby={feedback ? messageId : undefined}
        className={`h-14 w-full rounded-xl border bg-white px-4 text-base text-ink outline-none transition-[border-color,box-shadow] duration-200 focus:ring-4 motion-reduce:transition-none ${
          hasError
            ? 'border-danger focus:ring-danger/15'
            : 'border-line hover:border-brand-300 focus:border-brand-600 focus:ring-brand-600/15'
        }`}
      />

      <button
        type="submit"
        className="mt-4 flex h-14 w-full items-center justify-center rounded-xl bg-brand-700 px-6 text-base font-semibold text-white shadow-lg shadow-brand-900/15 transition-[background-color,box-shadow,transform] duration-200 hover:bg-brand-800 hover:shadow-xl hover:shadow-brand-900/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 active:translate-y-px motion-reduce:transition-none"
      >
        Continue
      </button>

      <div aria-live="polite">
        {feedback && (
          <p
            id={messageId}
            role={hasError ? 'alert' : 'status'}
            className={`mt-4 rounded-xl px-4 py-3 text-sm leading-6 ${
              hasError ? 'bg-danger-soft text-danger' : 'bg-brand-100 text-brand-800'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </div>
    </form>
  )
}
