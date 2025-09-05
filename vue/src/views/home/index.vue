<template>
  <div>
    <h1>{{ msg }}</h1>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import request from '@/request'

const msg = ref('这是home页面')

request.post('/login').then(res => {
  if (res.code === 200) {
    msg.value = res.data
  }
})
</script>
