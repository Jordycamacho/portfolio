import { useMutation } from '@tanstack/react-query'

import { apiClient } from '@/api/client'
import type { ContactPayload, ContactResponse } from '@/api/types'

async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const { data } = await apiClient.post<ContactResponse>('/api/contact', payload)
  return data
}

export function useContact() {
  return useMutation({
    mutationFn: submitContact,
  })
}
