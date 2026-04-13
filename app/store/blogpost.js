import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useBlogPostStore = defineStore('blogpost', () => {
    const blogList = ref([]);
    const PAGE_LIMIT = 10;
    const page = ref(1);
    const totalPages = ref(Infinity);

    const fetchBlogPosts = async () => {
        let url = `https://69dc970084f912a26403defe.mockapi.io/Articles`;
        if ( page.value) {
            url += `?page=${page.value}&limit=${PAGE_LIMIT}`;
        }
        try {
            const response = await fetch(url);
            const data = await response.json();
            if ( data ) {
                blogList.value = data;
            } else {
                totalPages.value = page.value - 1
            }
        } catch (error) {
            console.error('Error fetching blog posts:', error);
        }
    };

    const nextPage = () => {
        page.value++;
        fetchBlogPosts();
    };

    const previousPage = () => {
        page.value--;
        fetchBlogPosts();
    };

    return {
        page,
        blogList,
        fetchBlogPosts,
        nextPage,
        previousPage,
        totalPages
    }

})