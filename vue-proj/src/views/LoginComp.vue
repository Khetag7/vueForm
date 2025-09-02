<template>
    <div class="flex">
        <h2>Вы успешно Авторизовались в Системе</h2>
        <p>Здесь страница уже самого сайта после авторизации</p>
        <router-link to="/" class="back-link">Вернуться на главную</router-link>
     </div>
</template>

<script setup>

</script>

<style scoped>
    .flex
    {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 20px;
    }
</style>