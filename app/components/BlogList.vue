<template>
    <div class="">
        <div class="flex flex-col gap-3 p-5">
            <BlogPostItem v-for="blogPost in blogPostStore.blogList" :key="blogPost.id" :blogPost="blogPost"/>
            <CommonPagination 
                :totalPages="blogPostStore.totalPages"
                :page="blogPostStore.page"
                @nextPage="blogPostStore.nextPage"
                @previousPage="blogPostStore.previousPage"/>
        </div>
    </div>
</template>

<script setup>
import { useBlogPostStore } from '~/store/blogpost';

const blogPostStore = useBlogPostStore();

onMounted(async () => {
    await blogPostStore.fetchBlogPosts();
});
</script>