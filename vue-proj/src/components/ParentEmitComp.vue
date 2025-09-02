<script setup>
    import {ref, reactive} from 'vue'
    import ChildEmitComp from '@/components/ChildEmitComp.vue'
    import SlotComponentParent from '@/components/SlotComponentParent.vue'
    import SlotComponentChild from '@/components/SlotComponentChild.vue'

    const result = ref(null)
    const calc = (action) =>
    {
        // Функция
    }
</script>

<template>
    <h2>Title Parent</h2>
    <div>
        <input type="text">
        <input type="text">
        <div>{{ result }}</div>
    </div>
    <!-- *! Слоты Здесь -->
    <SlotComponentParent>
        <SlotComponentChild />
    </SlotComponentParent>

</template>

<style scoped>

</style>