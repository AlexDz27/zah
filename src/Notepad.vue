<script setup>
import { ref } from 'vue'

// TODO: on regular Enter, create new paragraph and focus on it
const ps = ref([
  '.',
])

function onEnter(e) {
  if (!e.shiftKey) e.preventDefault()

  console.log(123)
}
</script>

<template>
  <main class="main cont">
    <p contenteditable class="p" @keydown.enter="onEnter">{{ ps[0] }}</p>
  </main>
</template>