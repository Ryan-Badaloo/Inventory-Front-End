<template>
  <div class="flex">
    <SideBar />
    <div class="w-full">
      <UpdateClient />
    </div>
  </div>
</template>

<script setup>
import SideBar from '@/components/SideBar.vue';
import UpdateClient from '@/components/ModifyClient/UpdateClient.vue';
</script>