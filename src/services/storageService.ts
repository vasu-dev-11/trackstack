import { getSupabaseClient } from '../lib/supabaseClient'
import { slugify } from '../lib/utils'

export async function uploadCsvExport(userId: string, csvContent: string) {
  const client = getSupabaseClient()
  const fileName = `${new Date().toISOString().slice(0, 10)}-${slugify(
    userId,
  )}-transactions.csv`
  const filePath = `${userId}/${fileName}`

  const file = new Blob([csvContent], { type: 'text/csv;charset=utf-8' })
  const { error } = await client.storage
    .from('exports')
    .upload(filePath, file, { upsert: true, contentType: 'text/csv' })

  if (error) {
    throw error
  }

  return filePath
}
