<template>
  <div class="wrapper">
    <h2 class="title">{{ post?.title }}</h2>
    <p>{{ formatDate(post?.date) }}</p>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div class="body" v-html="post?.body"></div>
    <a href="/">トップ</a>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()
const route = useRoute()

const { data: post, error: fetchError } = await useAsyncData(
  () => `blog-post-${route.params.id}`,
  async () => {
    const apiUrl = config.public.apiUrl
    const blogId = config.public.blogId
    if (!apiUrl || !blogId) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Not Found',
      })
    }
    return await $fetch(`${apiUrl}${blogId}/entries/${route.params.id}`)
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
.wrapper {
  width: 600px;
  margin: auto;
}

.title {
  font-size: 30px;
}

.body {
  font-size: 20px;
}
</style>
