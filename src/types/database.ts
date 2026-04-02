export interface Database {
  public: {
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
    Tables: {
      budgets: {
        Row: {
          id: string
          user_id: string
          category: string
          limit_amount: number
          created_at: string
        }
        Relationships: []
        Insert: {
          id?: string
          user_id?: string
          category: string
          limit_amount: number
          created_at?: string
        }
        Update: {
          category?: string
          limit_amount?: number
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          title: string
          amount: number
          type: 'income' | 'expense'
          category: string
          date: string
          created_at: string
          is_recurring: boolean
          recurring_interval: 'monthly' | null
          next_occurrence_at: string | null
          source_transaction_id: string | null
        }
        Relationships: []
        Insert: {
          id?: string
          user_id?: string
          title: string
          amount: number
          type: 'income' | 'expense'
          category: string
          date: string
          created_at?: string
          is_recurring?: boolean
          recurring_interval?: 'monthly' | null
          next_occurrence_at?: string | null
          source_transaction_id?: string | null
        }
        Update: {
          title?: string
          amount?: number
          type?: 'income' | 'expense'
          category?: string
          date?: string
          is_recurring?: boolean
          recurring_interval?: 'monthly' | null
          next_occurrence_at?: string | null
          source_transaction_id?: string | null
        }
      }
    }
  }
}
