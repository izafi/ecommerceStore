import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowRight } from 'lucide-react'
import { INQUIRY_TOPICS } from './contactData'
import ContactSuccessState from './ContactSuccessState'

const ContactForm = () => {
  const [submittedData, setSubmittedData] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      topic: INQUIRY_TOPICS[0],
      orderNumber: '',
      message: '',
    },
  })

  const onSubmit = async (data) => {
    // Ready to connect to your Express / MongoDB POST /api/contact route
    await new Promise((resolve) => setTimeout(resolve, 500))
    setSubmittedData(data)
    reset()
  }

  const inputBaseClass =
    'w-full bg-[#FAF8F5] border border-stone-300 px-4 py-3 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#1C1917] focus:bg-white focus:outline-none transition-colors duration-300'

  if (submittedData) {
    return (
      <ContactSuccessState
        submittedData={submittedData}
        onReset={() => setSubmittedData(null)}
      />
    )
  }

  return (
    <div className="bg-white/80 border border-stone-200 p-8 md:p-12 h-full">
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#B45309] font-medium mb-2">
          Send a Note
        </p>
        <h2 className="font-serif text-2xl md:text-3xl text-[#1C1917] font-normal">
          Write to Our Concierge
        </h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Row 1: Full Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="fullName"
              className="block text-[11px] uppercase tracking-[0.18em] text-stone-700 mb-2"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Camille Laurent"
              className={inputBaseClass}
              {...register('fullName', {
                required: 'Please enter your name',
                minLength: { value: 2, message: 'Name is too short' },
              })}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-[#B45309]">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-[11px] uppercase tracking-[0.18em] text-stone-700 mb-2"
            >
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              placeholder="camille@example.com"
              className={inputBaseClass}
              {...register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-[#B45309]">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Subject & Optional Order Number */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="topic"
              className="block text-[11px] uppercase tracking-[0.18em] text-stone-700 mb-2"
            >
              Subject
            </label>
            <select
              id="topic"
              className={`${inputBaseClass} cursor-pointer`}
              {...register('topic')}
            >
              {INQUIRY_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="orderNumber"
              className="block text-[11px] uppercase tracking-[0.18em] text-stone-700 mb-2"
            >
              Order Number <span className="text-stone-400">(Optional)</span>
            </label>
            <input
              id="orderNumber"
              type="text"
              placeholder="e.g. AV-10482"
              className={inputBaseClass}
              {...register('orderNumber')}
            />
          </div>
        </div>

        {/* Row 3: Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-[11px] uppercase tracking-[0.18em] text-stone-700 mb-2"
          >
            Message *
          </label>
          <textarea
            id="message"
            rows="5"
            placeholder="How may our atelier assist you today?"
            className={inputBaseClass}
            {...register('message', {
              required: 'Please write a brief message',
              minLength: {
                value: 10,
                message: 'Please provide at least 10 characters',
              },
            })}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-[#B45309]">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-9 py-4 bg-[#1C1917] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#B45309] disabled:opacity-60 transition-all duration-300 cursor-pointer group"
          >
            <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </div>
  )
}

export default ContactForm