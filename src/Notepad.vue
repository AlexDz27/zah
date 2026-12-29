<script setup>
import { ref, nextTick, onMounted } from 'vue'

const ps = ref([
  '.',
])
const activeP = ref(0)

onMounted(() => {
  document.querySelectorAll('.p')[document.querySelectorAll('.p').length - 1].focus()
})

function onEnter(e) {
  if (!e.shiftKey) {
    ps.value.push('')
    nextTick(() => {
      e.preventDefault()
      e.currentTarget.nextSibling.focus()
    })
  }
}
function onBackspace(i, e) {
  console.log(e)
  console.log(i)

  if (e.currentTarget.textContent === '') {
    console.log(e)
    if (activeP.value !== 0) {
      ps.value.splice(i, 1);
      activeP.value -= 1

      e.currentTarget.previousSibling.focus()
    }
  }
}
function onFocus(i) {
  activeP.value = i
}
</script>

<template>
  <main class="main cont">
    <p
      v-for="(p, i) in ps"
      :key="i"
      contenteditable 
      class="p"
      @keydown.enter="onEnter"
      @keydown.backspace="onBackspace(i, $event)"
      @focus="onFocus(i)"
    >
      {{ p }}
    </p>

    <button type="button" @click="console.log(12)">Save</button>
  </main>
</template>