<template>
    <SectionTemplate templateName="Modify Clients">
        <div class="p-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-8 justify-items-center">
            <SelectItemButton @click="selectViewClient()" buttonText="View Clients" icon="person" :isActive="deviceActive==='view_client'"/>
            <SelectItemButton @click="selectAddClient()" buttonText="Add Client" icon="person_add" :isActive="deviceActive==='add_client'"/>
            <SelectItemButton @click="selectRemoveClient()" buttonText="Remove Client" icon="person_remove" :isActive="deviceActive==='remove_client'"/>
            <SelectItemButton @click="selectUpdateClient()" buttonText="Update Client" icon="manage_accounts" :isActive="deviceActive === 'update_client'"/>
        </div>
    </SectionTemplate>
</template>

<script setup>
import { ref } from 'vue';
import SectionTemplate from '@/components/SectionTemplate.vue';
import SelectItemButton from '../SelectItem/SelectItemButton.vue';

const emit = defineEmits(['deviceSelected']);
const deviceActive = ref('')

function selectAddClient() {
    deviceActive.value = 'add_client';
    emit('deviceSelected', deviceActive.value);
}

function selectRemoveClient() {
    deviceActive.value = 'remove_client';
    emit('deviceSelected', deviceActive.value);
}

function selectViewClient() {
    deviceActive.value = 'view_client';
    emit('deviceSelected', deviceActive.value);
}

function selectUpdateClient() {
    deviceActive.value = 'update_client';
    emit('deviceSelected', deviceActive.value);
}
</script>