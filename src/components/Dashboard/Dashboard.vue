<template>
<div class="w-full h-full grid grid-cols-4 gap-2 text-teal-800 p-2">

    <DashboardCard icon="devices" title="Number Of Devices" :value="NumberDevices"/>
    <DashboardCard icon="assignment_ind" title="Number Of Assigned Devices" :value="NumberAssignedDevices"/>
    <DashboardCard icon="dangerous" title="Number of BOS Devices" :value="NumberBOSDevices"/>
    <DashboardCard icon="star" title="Other Item" value="25"/>

    <div class="bg-white rounded-2xl shadow-md shadow-gray-400 w-full col-span-4">
        <pie-chart class="p-2 w-1/3 h-96"/>
    </div>
    
</div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import DashboardCard from './DashboardSmallCard.vue';
import PieChart from './PieChart.vue';
import axios from 'axios';
import { useBaseURLComposable } from '../../composable/useUrlcomposable.js';

const NumberDevices = ref(0)
const NumberAssignedDevices = ref(0)
const NumberBOSDevices = ref(0)

async function getDevices() {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-items/`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        NumberDevices.value = response.data.length
        console.log("Number of Devices: ", NumberDevices.value)
        
    } catch (error) {
        console.error('Error finding item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }
}

async function getAssignedDevices() {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-items/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                has_client: true
            }
        });
        NumberAssignedDevices.value = response.data.length
        console.log("Number of Assigned Devices: ", NumberAssignedDevices.value)
        
    } catch (error) {
        console.error('Error finding item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }
}

async function getBOSDevices() {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-items/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                is_bos: true
            }
        });
        NumberBOSDevices.value = response.data.length
        console.log("Number of BOS Devices: ", NumberBOSDevices.value)
        
    } catch (error) {
        console.error('Error finding item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }
}



onMounted(() => {
    getDevices();
    getAssignedDevices();
    getBOSDevices();
});
</script>
