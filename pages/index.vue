<template>
  <div class="list">
    <div v-for="(post, index) in posts || []" :key="index" class="item">
      <a :href="`/blog/${post.id}`">
        <h2 class="title">{{ post.title }}：テスト</h2>
        <p>{{ formatDate(post.date) }}</p>
      </a>
    </div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()

const { data: posts, error: fetchError } = await useAsyncData(
  'blog-posts',
  async () => {
    const apiUrl = config.public.apiUrl
    const blogId = config.public.blogId
    if (!apiUrl || !blogId) {
      return []
    }
    const data = await $fetch(`${apiUrl}${blogId}/entries`)
    return data.items
  },
)

if (fetchError.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found',
  })
}
</script>

<style>
.list {
  width: 600px;
  margin: 20px auto 0;
}

.item {
  border-radius: 5px;
  background: #e5e5e5;
  margin-bottom: 20px;
}

.item > a {
  padding: 10px;
  box-sizing: border-box;
  display: block;
  text-decoration: none;
  color: #000;
}

.title {
  margin: 0;
  padding: 0;
}
</style>
