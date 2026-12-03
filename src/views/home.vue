<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import axios from 'axios'
import { ragBibleService, type QuestionResponse } from '@/services/RAGBibleService'
import { useQuestionStore } from '@/stores/questionStore'

const questionStore = useQuestionStore()
const question = ref('')
const response = ref<QuestionResponse | null>(null)
const passages = computed(() => response.value?.passages ?? response.value?.passage ?? [])
const loading = ref(false)
const error = ref('')

onMounted(() => {
  questionStore.loadQuestions()
})

async function askQuestion(value?: string | Event) {
  const query = (typeof value === 'string' ? value : question.value).trim()
  if (!query) {
    response.value = null
    error.value = 'Enter a question.'
    return
  }

  question.value = query

  loading.value = true
  error.value = ''

  try {
    response.value = await ragBibleService.postQuestion(query)
  } catch (err) {
    response.value = null
    const data = axios.isAxiosError(err) ? err.response?.data : null
    error.value = data?.error || data?.message || 'Could not answer that question.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-container class="sanctuary-stage mx-auto max-w-3xl">
    <p class="sanctuary-kicker">Scripture</p>
    <h1 class="sanctuary-heading">Read a passage</h1>
    <p class="sanctuary-lede">Ask a question, then read the answer and the passages behind it.</p>

    <p v-if="questionStore.loading" class="faq-status">Loading questions…</p>
    <v-alert v-else-if="questionStore.error" type="error" variant="tonal" class="sanctuary-alert">
      {{ questionStore.error }}
    </v-alert>
    <div v-else-if="questionStore.questions.length" class="faq-scroll">
      <ul class="faq-list" aria-label="Questions">
        <li v-for="item in questionStore.questions" :key="item">
          <button type="button" class="faq" @click="askQuestion(item)">{{ item }}</button>
        </li>
      </ul>
    </div>

    <form class="sanctuary-form" @submit.prevent="askQuestion">
      <v-text-field
        v-model="question"
        label="Question"
        placeholder="What does John 3:16 mean?"
        hide-details
        variant="outlined"
        density="comfortable"
        color="primary"
        class="sanctuary-field"
      />
      <v-btn type="submit" color="primary" size="large" :loading="loading">Ask</v-btn>
    </form>

    <v-alert v-if="error" type="error" variant="tonal" class="sanctuary-alert">
      {{ error }}
    </v-alert>

    <v-card v-if="response" class="scripture-card" variant="flat">
      <p class="answer">{{ response.answer }}</p>

      <section v-if="passages.length" class="passages" aria-labelledby="passages-heading">
        <h2 id="passages-heading" class="passages-heading">Passages</h2>
        <section
          v-for="(item, index) in passages"
          :key="`${item.reference}-${index}`"
          class="passage"
        >
          <p class="scripture-ref">{{ item.reference }}</p>
          <p class="passage-content">{{ item.content }}</p>
          <p v-if="item.similarity != null" class="scripture-trans">
            Similarity {{ item.similarity }}
          </p>
        </section>
      </section>
    </v-card>
  </v-container>
</template>

<style scoped>
.faq-status {
  margin-bottom: 1.25rem;
  color: rgba(244, 240, 232, 0.55);
  font-size: 0.95rem;
}

.faq-scroll {
  max-height: 300px;
  margin-bottom: 1.5rem;
  overflow-y: auto;
  padding: 2rem;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.faq {
  width: 100%;
  border: 1px solid rgba(244, 240, 232, 0.14);
  border-radius: 16px;
  background: transparent;
  color: rgba(244, 240, 232, 0.82);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.95rem;
  line-height: 1.45;
  padding: 0.7rem 0.95rem;
  text-align: left;
}

.faq:hover {
  border-color: rgba(244, 240, 232, 0.32);
  color: #f7f4ee;
}

.sanctuary-form {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-bottom: 2.25rem;
}

.sanctuary-field {
  flex: 1;
}

.sanctuary-alert {
  margin-bottom: 1.5rem;
}

.scripture-card {
  padding: 2.75rem 2.25rem 2.4rem;
  border: 1px solid rgba(244, 240, 232, 0.08);
  border-radius: 28px;
  background:
    radial-gradient(ellipse 80% 60% at 50% 120%, rgba(90, 74, 56, 0.18), transparent 55%),
    rgba(14, 13, 12, 0.78);
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(244, 240, 232, 0.05);
}

.answer {
  margin-bottom: 2rem;
  color: #f7f4ee;
  font-size: 1.35rem;
  line-height: 1.6;
}

.passages-heading {
  margin-bottom: 1.25rem;
  color: rgba(244, 240, 232, 0.55);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

.passage + .passage {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(244, 240, 232, 0.08);
}

.scripture-ref {
  margin-bottom: 0.65rem;
  color: rgba(244, 240, 232, 0.72);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
}

.passage-content {
  color: rgba(247, 244, 238, 0.88);
  font-size: 1.05rem;
  line-height: 1.65;
}

.scripture-trans {
  margin-top: 0.85rem;
  color: rgba(244, 240, 232, 0.42);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

@media (min-width: 640px) {
  .sanctuary-form {
    flex-direction: row;
    align-items: center;
  }

  .scripture-card {
    padding: 3.25rem 3rem 2.75rem;
  }
}
</style>
