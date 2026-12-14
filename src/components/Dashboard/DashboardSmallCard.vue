<template>
<div class="p-3 w-full h-56 flex flex-col bg-white rounded-2xl shadow-md shadow-gray-400">
    <div class="flex justify-around">
        <h1 class="mt-2 text-lg text-center font-medium text-gray-400">{{ title }}</h1>
        <span class="pl-2 material-icons !text-7xl text-gry-500"> {{ icon }} </span>
    </div>
    
    <h1 class="mb-5 mt-auto font-bold text-5xl text-center text-blue-500">{{ value }}</h1>
</div>
</template>

<script setup>
defineProps({
title: String,
icon: String,
value: {
    type: [Number, String],
    default: 0
},
});
</script>