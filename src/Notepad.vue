<script setup>
import { ref, nextTick, onMounted } from 'vue'

const ps = ref([
  '.',
])
const activePIdx = ref(0)
const activePTxt = ref('')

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
  activePIdx.value = i
}
// TODO: 1. activeP t; 2. activeP via idx)
function onInput(e) {
  // activePTxt.value = e.currentTarget.textContent
  // console.log(e.currentTarget.textContent)

  ps.value[activePIdx.value] = e.currentTarget.textContent
  console.log(ps.value)
}
</script>

<template>
  <main class="main cont">
    <p
      v-for="(p, i) in ps"
      :key="i"
      contenteditable 
      class="p"
      @keyup="onInput"
      @keydown.enter="onEnter"
      @keydown.backspace="onBackspace(i, $event)"
      @focus="onFocus(i)"
    >
      {{ p }}
    </p>
  </main>
</template>