import { useState, useEffect } from 'react'
import { DataTable } from '../components/ui/DataTable'
import { Download, Eye } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useAuthStore } from '../stores/authStore'
import { rechargeService } from '../services/recharge'

export function History() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user, isAuthenticated } = useAuthStore()

  useEffect(() => {
    const loadHistory = async () => {
      if (!isAuthenticated || !user?.id) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')
        const data = await rechargeService.getHistory(user.id)
        // API returns { transactions: [...] }
        const recharges = data.transactions || []

        const mapped = recharges.map((r) => ({
          id: r.transactionId,
          date: new Date(r.createdAt).toLocaleString(),
          type: 'Mobile Recharge',
          number: r.number,
          amount: r.amount,
          status: r.status === 'success' ? 'Success' : r.status,
          operator: r.operator || r.planId?.operator || 'N/A',
        }))

        setTransactions(mapped)
      } catch (err) {
        console.error('Failed to load recharge history:', err)
        setError(err.message || 'Failed to load history. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadHistory()
  }, [isAuthenticated, user])

  const columns = [
    {
      key: 'id',
      label: 'Transaction ID',
      sortable: true,
    },
    {
      key: 'date',
      label: 'Date',
      sortable: true,
    },
    {
      key: 'type',
      label: 'Type',
      sortable: true,
    },
    {
      key: 'number',
      label: 'Number',
    },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (value) => `₹${value}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === 'Success'
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            type="button"
            onClick={() => {
              // In a real app, open a detailed view modal
              console.log('View transaction details:', row)
              alert(`Transaction ${row.id}\nAmount: ₹${row.amount}\nStatus: ${row.status}`)
            }}
          >
            <Eye size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            onClick={() => {
              // In a real app, trigger a PDF/download export
              console.log('Download receipt for:', row)
              alert(`Downloading receipt for transaction ${row.id}`)
            }}
          >
            <Download size={16} />
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6 page-fade-in">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">Transaction History</h1>
        <p className="text-gray-300">View all your recharge transactions</p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
          {error}
        </div>
      )}

      <DataTable
        columns={columns}
        data={transactions}
        searchable
        pagination
        loading={loading}
      />
    </div>
  )
}

