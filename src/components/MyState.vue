<script setup>

import { store } from '../store.js'

const myup = () => {
  store.cnt++;
}
const mydw = () => {
  store.cnt--;
}
const myyh = () => {
  store.nm = "영희"
}
const mycs = () => {
  store.nm = "철수"
}

</script>

<template>
  {{ store.cnt }} {{ store.nm }}
  <button type="button" @click="myup">UP</button>
  <button type="button" @click="mydw">DW</button>
  <button type="button" @click="myyh">영희</button>
  <button type="button" @click="mycs">철수</button>

</template>

<style scoped></style>
