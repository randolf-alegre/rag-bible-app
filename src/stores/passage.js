import { ref } from 'vue'
import { defineStore } from 'pinia'
import { http } from '@/api/client'

export const usePassageStore = defineStore('passage', () => {
  const passage = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function loadPassage(reference) {
    const query = reference.trim()
    if (!query) {
      passage.value = null
      error.value = 'Enter a passage reference.'
      return
    }

    loading.value = true
    error.value = ''

    try {
      const { data } = await http.get(`/${encodeURIComponent(query)}`)
      passage.value = data
    } catch (err) {
      passage.value = null
      error.value = err.response?.data?.error || 'Could not load that passage.'
    } finally {
      loading.value = false
    }
  }

  return { passage, loading, error, loadPassage }
})
