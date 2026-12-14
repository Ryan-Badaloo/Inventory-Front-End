<template>
  <div class="flex">
    <SideBar />
    <div class="w-full">
      <ViewClientInformation />
    </div>
  </div>
</template>

<script setup>
import SideBar from '@/components/SideBar.vue';
import ViewClientInformation from '@/components/ModifyClient/ViewClientInformation.vue';
</script>