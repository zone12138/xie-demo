<template>
  <div>
    <el-upload
      class="text-[20px] text-[#8c939d] w-[178px] h-[178px] text-center"
      drag
      accept="image/*"
      :show-file-list="false"
      :on-change="handleAvatarChange"
    >
      <img v-if="imageUrl" :src="imageUrl" class="avatar" />
      <el-icon v-else><Plus /></el-icon>
    </el-upload>

    <div class="w-[1px] h-[1px] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" :style="style"></div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElUpload } from "element-plus";
import { Plus } from "@element-plus/icons-vue";
const style = reactive({
  boxShadow: ""
})
const imageUrl = ref("");
const handleAvatarChange = (file) => {
  const reader = new FileReader();
  reader.readAsDataURL(file.raw);

  reader.onload = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = reader.result;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      let boxShadow = "";
      for (let i = 0; i < img.width; i++) {
        for (let j = 0; j < img.height; j++) {
          const pixel = ctx.getImageData(i, j, 1, 1).data;
          const [r, g, b, a] = pixel;
          boxShadow += `${i}px ${j}px 0px rgba(${r}, ${g}, ${b}, ${a / 255}),`;
        }
      }
      boxShadow = boxShadow.replace(/,$/, '');
      style.boxShadow = boxShadow;
    };
  };
};
</script>
