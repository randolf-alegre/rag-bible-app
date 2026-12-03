<script setup>
import { computed, ref, watch } from 'vue'
import { http } from '@/api/client'
import { testaments } from '@/data/books'

const selectedBook = ref(testaments[1].books.find((book) => book.name === 'John'))
const chapter = ref(3)
const passage = ref(null)
const loading = ref(false)
const error = ref('')

const chapters = computed(() =>
  Array.from({ length: selectedBook.value.chapters }, (_, index) => index + 1),
)

function chooseBook(book) {
  selectedBook.value = book
  chapter.value = 1
}

async function loadChapter() {
  const reference = `${selectedBook.value.name} ${chapter.value}`
  loading.value = true
  error.value = ''

  try {
    const { data } = await http.get(`/${encodeURIComponent(reference)}`)
    passage.value = data
  } catch (err) {
    passage.value = null
    error.value = err.response?.data?.error || 'Could not load that chapter.'
  } finally {
    loading.value = false
  }
}

watch([selectedBook, chapter], loadChapter, { immediate: true })
</script>

<template>
  <v-container class="sanctuary-stage bible-stage mx-auto max-w-4xl">
    <p class="sanctuary-kicker">Bible</p>
    <h1 class="sanctuary-heading">Read a chapter</h1>
    <p class="sanctuary-lede">Choose a book, then a chapter, and read it through.</p>

    <section v-for="testament in testaments" :key="testament.name" class="testament">
      <h2 class="testament-name">{{ testament.name }}</h2>
      <div class="choice-row">
        <button
          v-for="book in testament.books"
          :key="book.name"
          type="button"
          class="choice"
          :class="{ 'is-selected': book.name === selectedBook.name }"
          :aria-pressed="book.name === selectedBook.name"
          @click="chooseBook(book)"
        >
          {{ book.name }}
        </button>
      </div>
    </section>

    <section class="chapters" :aria-label="`${selectedBook.name} chapters`">
      <h2 class="testament-name">{{ selectedBook.name }}</h2>
      <div class="choice-row">
        <button
          v-for="number in chapters"
          :key="number"
          type="button"
          class="choice choice-chapter"
          :class="{ 'is-selected': number === chapter }"
          :aria-pressed="number === chapter"
          @click="chapter = number"
        >
          {{ number }}
        </button>
      </div>
    </section>

    <p v-if="loading" class="bible-status">Opening the chapter…</p>

    <v-alert v-if="error" type="error" variant="tonal" class="bible-alert">
      {{ error }}
    </v-alert>

    <v-card v-if="passage" class="chapter-card" variant="flat">
      <p class="chapter-ref">{{ passage.reference }}</p>
      <ol class="chapter-verses">
        <li v-for="verse in passage.verses" :key="verse.verse">
          <span class="verse-number">{{ verse.verse }}</span>
          <span>{{ verse.text.trim() }}</span>
        </li>
      </ol>
      <p class="chapter-trans">{{ passage.translation_name }}</p>
    </v-card>
  </v-container>
</template>

<style scoped>
.bible-stage {
  padding-bottom: 5rem;
}

.testament,
.chapters {
  margin-bottom: 1.75rem;
}

.testament-name {
  margin-bottom: 0.75rem;
  color: rgba(244, 240, 232, 0.48);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.choice-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.chapters .choice-row {
  max-height: 9.5rem;
  overflow: auto;
  padding-right: 0.15rem;
}

.choice {
  border: 1px solid rgba(244, 240, 232, 0.14);
  border-radius: 999px;
  background: transparent;
  color: rgba(244, 240, 232, 0.78);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.84rem;
  line-height: 1;
  padding: 0.45rem 0.8rem;
}

.choice-chapter {
  min-width: 2.4rem;
  padding-inline: 0.55rem;
}

.choice.is-selected {
  border-color: transparent;
  background: #f4f0e8;
  color: #141210;
}

.bible-status {
  margin-bottom: 1rem;
  color: rgba(244, 240, 232, 0.55);
  font-size: 0.95rem;
}

.bible-alert {
  margin-bottom: 1.5rem;
}

.chapter-card {
  padding: 2.5rem 1.75rem 2rem;
  border: 1px solid rgba(244, 240, 232, 0.08);
  border-radius: 28px;
  background:
    radial-gradient(ellipse 80% 60% at 50% 120%, rgba(90, 74, 56, 0.18), transparent 55%),
    rgba(14, 13, 12, 0.78);
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(244, 240, 232, 0.05);
}

.chapter-ref,
.chapter-trans {
  color: rgba(244, 240, 232, 0.62);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

.chapter-ref {
  margin-bottom: 1.5rem;
}

.chapter-verses {
  margin: 0;
  padding: 0;
  list-style: none;
}

.chapter-verses li {
  display: grid;
  grid-template-columns: 2.25rem 1fr;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
  color: #f7f4ee;
  font-size: 1.05rem;
  line-height: 1.65;
}

.verse-number {
  color: rgba(244, 240, 232, 0.42);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  padding-top: 0.35rem;
}

.chapter-trans {
  margin-top: 1.5rem;
  color: rgba(244, 240, 232, 0.42);
}

@media (min-width: 640px) {
  .chapter-card {
    padding: 3rem 2.75rem 2.4rem;
  }
}
</style>
