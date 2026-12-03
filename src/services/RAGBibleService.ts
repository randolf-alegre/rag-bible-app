import axios from 'axios'

export interface QuestionRequest {
  question: string
}

export interface QuestionPassage {
  reference: string
  content: string
  similarity: number
}

export interface QuestionResponse {
  answer: string
  passage?: QuestionPassage[]
  passages?: QuestionPassage[]
}

export interface QuestionsResponse {
  questions: string[]
}

const http = axios.create({
  baseURL: import.meta.env.VITE_RAG_API_BASE_URL || '',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
})

export class RAGBibleService {
  async getQuestions(): Promise<string[]> {
    const { data } = await http.get<QuestionsResponse>('/questions')
    return data.questions ?? []
  }

  async postQuestion(question: string): Promise<QuestionResponse> {
    const payload: QuestionRequest = { question }
    const { data } = await http.post<QuestionResponse>('/questions', payload)
    return data
  }
}

export const ragBibleService = new RAGBibleService()
