import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { HelpCircle, ChevronDown, ChevronUp, Mail, MessageCircle } from 'lucide-react'

const faqs = [
  {
    question: 'How do I recharge my mobile?',
    answer: 'Enter your 10-digit mobile number, select your operator and circle, choose a plan, and complete the payment.',
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'We accept Credit/Debit Cards, UPI, Wallets, and Net Banking.',
  },
  {
    question: 'How long does it take for recharge to reflect?',
    answer: 'Most recharges are instant. In rare cases, it may take up to 5 minutes.',
  },
  {
    question: 'Can I get a refund?',
    answer: 'Refunds are processed within 5-7 business days if the recharge fails or is not applied.',
  },
]

export function Support() {
  const [openFaq, setOpenFaq] = useState(null)
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    message: '',
  })

  const handleSubmitTicket = (e) => {
    e.preventDefault()
    // Handle ticket submission
    alert('Support ticket submitted successfully!')
    setTicketForm({ subject: '', message: '' })
  }

  return (
    <div className="space-y-6 page-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">Support Center</h1>
        <p className="text-gray-300">We're here to help you</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="text-orange-400" size={24} />
                Frequently Asked Questions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-600 pb-4 last:border-0">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <span className="font-medium text-gray-100">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp size={20} className="text-gray-400" />
                    ) : (
                      <ChevronDown size={20} className="text-gray-400" />
                    )}
                  </button>
                  {openFaq === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2 text-gray-300 text-sm"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="text-orange-400" size={24} />
                Contact Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitTicket} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    Message
                  </label>
                  <textarea
                    value={ticketForm.message}
                    onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Submit Ticket
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-600">
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail size={20} />
                  <div>
                    <p className="font-medium text-gray-100">Email Support</p>
                    <p className="text-sm">support@rechargehub.com</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

