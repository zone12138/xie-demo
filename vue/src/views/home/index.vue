<template>
  <div class="markdown-body p-10" v-html="msg"></div>
</template>

<script setup>
import { ref } from "vue";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";
import "github-markdown-css";

const marked = new Marked(
  markedHighlight({
    langPrefix: "hljs language-",
    highlight: (code, lang) => {
      const language = hljs.getLanguage(lang) ? lang : "plaintext";
      return hljs.highlight(code, { language }).value;
    },
  })
);

import request from "@/request";

const msg = ref("这是home页面");

request.get("/readDocs/demo").then((res) => {
  console.log(res);
  if (res.code === 200) {
    msg.value = marked.parse(res.data);
  }
});
</script>
