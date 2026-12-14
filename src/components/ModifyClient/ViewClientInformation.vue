<template>
<div>
    <div class="space-y-5 p-2">
        <!-- THIS IS THE DEVICE SECTION -->
        <div class="space-y-4">
            <div v-if="clientData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Device Identification</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">First Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.firstname ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Last Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.lastname ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Email</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.email ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Phone Number</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.phone_number ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Position</p>
                    <p class="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{{ clientData.position ?? '—' }}</p>
                </div>
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Location Information</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Parish</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.parish_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Location Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.ltype_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Location</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.location_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Division</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.division_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Branch</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.branch_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Client Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ clientData.unit_name ?? '—' }}</p>
                </div>
                
            </div>

        </div>
    </div>
</div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import axios from 'axios';
import {useBaseURLComposable} from '@/composable/useUrlcomposable'
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const clientData = ref(null);
const errorMessage = ref(null);


async function getClientDetails() {
    const client_id = route.params.id;
    console.log("Client ID:", client_id);

    if (!client_id) {
        errorMessage.value = "Client is missing.";
        alert(errorMessage.value)
        return;
    }

    clientData.value = null;

    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-client/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                id: client_id,

            }
        });

        console.log(response.data)

        clientData.value = response.data
        console.log("Client: ", clientData.value);
        
    } catch (error) {
        if (error.response?.status === 401) {
            router.push({name: 'UserLogin' });
            alert("Please Log In Again")
        }
        console.error('Error creating item:', error.response?.data || error.message);
        alert("Failed to find client. Check console.");
    }
}

watch(
    () => [route.params.id],
    async () => {
        await getClientDetails();
    },
    { immediate: true }
);
</script>
