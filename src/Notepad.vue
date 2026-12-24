<script setup>
import { ref, nextTick } from 'vue'

const ps = ref([
  '.',
])

function onEnter(e) {
  if (!e.shiftKey) {
    ps.value.push('')
    nextTick(() => {
      e.preventDefault()
      e.currentTarget.nextSibling.focus()
    })
  }
}
</script>

<template>
  <main class="main cont">
    <p v-for="(p, i) in ps" :key="i" contenteditable class="p" @keydown.enter="onEnter">{{ p }}</p>
  </main>
</template>