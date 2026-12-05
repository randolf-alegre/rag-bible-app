<script setup>
import { Analytics } from '@vercel/analytics/vue'
</script>

<template>
  <v-app class="sanctuary">
    <Analytics />
    <v-app-bar class="sanctuary-bar" color="transparent" flat>
      <div class="sanctuary-bar-inner">
        <router-link to="/" class="sanctuary-brand">RAG Bible</router-link>
        <nav class="sanctuary-nav" aria-label="Primary">
          <router-link to="/" class="sanctuary-link" exact-active-class="is-active">Home</router-link>
          <router-link to="/bible" class="sanctuary-link" exact-active-class="is-active">Bible</router-link>
        </nav>
      </div>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<style scoped>
.sanctuary-bar {
  border-bottom: 1px solid rgba(244, 240, 232, 0.06);
}

.sanctuary-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 1rem;
  padding-inline: 0.5rem;
}

.sanctuary-brand {
  color: #f7f4ee;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-decoration: none;
  text-transform: uppercase;
}

.sanctuary-nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.sanctuary-link {
  color: rgba(244, 240, 232, 0.5);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  padding: 0.4rem 0.7rem;
  text-decoration: none;
  text-transform: uppercase;
}

.sanctuary-link.is-active {
  color: #f7f4ee;
  box-shadow: inset 0 -1px 0 #f4f0e8;
}
</style>
