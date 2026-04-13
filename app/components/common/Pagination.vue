<template>
    <div class="flex items-center justify-between gap-3">
        <button @click="previousPage" class="cursor-pointer" :disabled="page < 1">Previous</button>
        <span>Page {{ page }}</span>
        <button @click="nextPage" class="cursor-pointer">Next</button>
    </div>
</template>
<script setup>
defineProps({
    page: {
        type: Number,
        required: true
    }
});

const emit = defineEmits(['nextPage', 'previousPage']);
const nextPage = () => {
    emit('nextPage');
};

const previousPage = () => {
    emit('previousPage');
};
</script>