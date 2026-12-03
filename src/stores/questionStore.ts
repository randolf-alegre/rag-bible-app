import { ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
import { ragBibleService } from '@/services/RAGBibleService'

export const useQuestionStore = defineStore('question', () => {
  const questions = ref<string[]>([])
  const loading = ref(false)
  const error = ref('')

  async function loadQuestions() {
    loading.value = true
    error.value = ''

    try {
      questions.value = await ragBibleService.getQuestions()
    } catch (err) {
      questions.value = []
      const data = axios.isAxiosError(err) ? err.response?.data : null
      error.value = data?.error || data?.message || 'Could not load questions.'
    } finally {
      loading.value = false
    }
  }

  return { questions, loading, error, loadQuestions }
})
