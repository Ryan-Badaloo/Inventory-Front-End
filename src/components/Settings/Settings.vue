<template>
    <SectionTemplate templateName="Settings">
        <div class="p-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-8 justify-items-center">
            <SelectItemButton @click="selectCPUType()" buttonText="Edit CPU Type" icon="memory" :isActive="deviceActive==='cpu_type'"/>
            <SelectItemButton @click="selectConnectionType()" buttonText="Edit Connection Type" icon="cable" :isActive="deviceActive==='connection_type'"/>
            <SelectItemButton @click="selectPrinterFeature()" buttonText="Edit Printer Feature" icon="print" :isActive="deviceActive==='printer_feature'"/>
            <SelectItemButton @click="selectFormFactor()" buttonText="Edit Form Factor" icon="desktop_windows" :isActive="deviceActive==='form_factor'"/>
            <SelectItemButton @click="selectRaidType()" buttonText="Edit Raid Type" icon="dns" :isActive="deviceActive==='raid_type'"/>
            <SelectItemButton @click="selectMeetingRoom()" buttonText="Edit Meeting Room" icon="meeting_room" :isActive="deviceActive==='meeting_room'"/>
            <SelectItemButton @click="selectMonitorType()" buttonText="Edit Monitor Type" icon="monitor" :isActive="deviceActive==='monitor_type'"/>
            <SelectItemButton @click="selectMonitorFunction()" buttonText="Edit Monitor Function" icon="display_settings" :isActive="deviceActive==='monitor_function'"/>
            <SelectItemButton @click="selectBagType()" buttonText="Edit Bag Type" icon="backpack" :isActive="deviceActive==='bag_type'"/>
            <SelectItemButton @click="selectBagFabricType()" buttonText="Edit Bag Fabric Type" icon="texture" :isActive="deviceActive==='bag_fabric_type'"/>
            <SelectItemButton @click="selectOperatingSystem()" buttonText="Edit Operating System" icon="computer" :isActive="deviceActive==='operating_system'"/>
            <SelectItemButton @click="selectMemoryCapacity()" buttonText="Edit Memory Capacity" icon="developer_board" :isActive="deviceActive==='memory_capacity'"/>
            <SelectItemButton @click="selectHardDiskCapacity()" buttonText="Edit Hard Disk Capacity" icon="storage" :isActive="deviceActive==='hard_disk_capacity'"/>
            <SelectItemButton @click="selectMicrosoftOfficeVersion()" buttonText="Edit Microsoft Office Version" icon="description" :isActive="deviceActive==='microsoft_office_version'"/>
            <SelectItemButton @click="selectProcessorType()" buttonText="Edit Processor Type" icon="settings_input_component" :isActive="deviceActive==='processor_type'"/>

            <SelectItemButton @click="selectLocation()" buttonText="Edit Locations" icon="location_on" :isActive="deviceActive === 'location'"/>
            <SelectItemButton @click="selectDivision()" buttonText="Edit Divisions" icon="corporate_fare" :isActive="deviceActive === 'division'"/>
            <SelectItemButton @click="selectUnit()" buttonText="Edit Units" icon="groups" :isActive="deviceActive === 'unit'"/>
            <SelectItemButton @click="selectBranch()" buttonText="Edit Branches" icon="account_tree" :isActive="deviceActive === 'branch'"/>

        </div>
    </SectionTemplate>
</template>

<script setup>
import { ref, nextTick } from 'vue';
import SectionTemplate from '@/components/SectionTemplate.vue';
import SelectItemButton from '../SelectItem/SelectItemButton.vue';

const emit = defineEmits(['deviceSelected']);
const deviceActive = ref('')

function scrollToSecondForm() {
    const sections = document.querySelectorAll(".device-form-section")

    if (sections.length > 1) {
        sections[1].scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }
}

async function selectSystemStatus() {
    deviceActive.value = 'system_status';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectCPUType() {
    deviceActive.value = 'cpu_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectConnectionType() {
    deviceActive.value = 'connection_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectPrinterFeature() {
    deviceActive.value = 'printer_feature';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectFormFactor() {
    deviceActive.value = 'form_factor';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectRaidType() {
    deviceActive.value = 'raid_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectMeetingRoom() {
    deviceActive.value = 'meeting_room';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectMonitorType() {
    deviceActive.value = 'monitor_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectMonitorFunction() {
    deviceActive.value = 'monitor_function';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectBagType() {
    deviceActive.value = 'bag_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectBagFabricType() {
    deviceActive.value = 'bag_fabric_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectOperatingSystem() {
    deviceActive.value = 'operating_system';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectMemoryCapacity() {
    deviceActive.value = 'memory_capacity';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectHardDiskCapacity() {
    deviceActive.value = 'hard_disk_capacity';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectMicrosoftOfficeVersion() {
    deviceActive.value = 'microsoft_office_version';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectProcessorType() {
    deviceActive.value = 'processor_type';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectLocation() {
    deviceActive.value = 'location';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectDivision() {
    deviceActive.value = 'division';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectUnit() {
    deviceActive.value = 'unit';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}
async function selectBranch() {
    deviceActive.value = 'branch';
    emit('deviceSelected', deviceActive.value);

    await nextTick();
    scrollToSecondForm();
}

</script>