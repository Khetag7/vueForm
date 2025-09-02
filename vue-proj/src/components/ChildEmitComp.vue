<script setup>
    import {ref, reactive} from 'vue'
    import {Hooks} from '@/hooks/helpers'

    const props = defineProps({
        firstNum:
        {
            type: Number
        },
    })
</script>

<template>
    <h2>Title Child</h2>
    <div>
        <!-- *! Emits здесь -->
        <button @click="$emit('calc', '+')">+</button>
        <button @click="$emit('calc', '-')">-</button>
        <button @click="$emit('calc', '*')">*</button>
        <button @click="$emit('calc', '/')">/</button>
    </div>
</template>

<style scoped>

</style>