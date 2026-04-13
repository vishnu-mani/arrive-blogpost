<template>
    <div class="flex">
        <div class="flex p-5 gap-3 border rounded-lg w-full">
            <div class="flex shrink-0 size-10">
                <img :src="blogPost.image" :alt="blogPost.title" class="object-cover" />
            </div>
            <div class="flex flex-col gap-3">
                <h2 class="text-xl font-semibold text-zinc-700">{{blogPost.title}}</h2>
                <p class="">{{blogPost.intro}}</p>
                <p class="">{{blogPost.text}}</p>
                <div class="text-right italic">- {{blogPost.author}}</div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    blogPost: {
        type: Object,
        required: true
    }
});
</script>