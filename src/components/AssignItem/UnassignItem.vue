<template>

    <div>
<!-- THIS DISPLAYS THE SEARCH BAR AND RADIO BUTTONS ////////////////////////////////////////////////////////////-->
        <div>
            <div class="grid grid-cols-4 gap-4 p-2">
                <!-- Device Type Search Bar -->
                <div>
                    <label
                        for="device_type"
                        class="block mb-2 text-sm font-medium text-gray-900 sr-only"
                    >
                        Device Type
                    </label>

                    <div class="relative">

                        <!-- Search Icon -->
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                                class="w-4 h-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>

                        <!-- Search Input -->
                        <input
                            type="search"
                            v-model="device_type_search"
                            id="device_type"
                            class="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500 outline-none"
                            placeholder="Device Type"
                        />

                    </div>
                </div>

                <!-- Serial Number Search Bar -->
                <div>
                    <label
                        for="serial_number"
                        class="block mb-2 text-sm font-medium text-gray-900 sr-only"
                    >
                        Serial Number
                    </label>

                    <div class="relative">

                        <!-- Search Icon -->
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                                class="w-4 h-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>

                        <!-- Search Input -->
                        <input
                            type="search"
                            v-model="serial_number_search"
                            id="serial_number"
                            class="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500 outline-none"
                            placeholder="Serial Number"
                        />

                    </div>
                </div>

                <!-- Inventory Number Search Bar -->
                <div>
                    <label
                        for="inventory_number"
                        class="block mb-2 text-sm font-medium text-gray-900 sr-only"
                    >
                        Inventory Number
                    </label>

                    <div class="relative">

                        <!-- Search Icon -->
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                                class="w-4 h-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>

                        <!-- Search Input -->
                        <input
                            type="search"
                            v-model="inventory_number_search"
                            id="inventory_number"
                            class="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500 outline-none"
                            placeholder="Inventory Number"
                        />

                    </div>
                </div>

                <!-- Client Search Bar -->
                <div>
                    <label
                        for="client"
                        class="block mb-2 text-sm font-medium text-gray-900 sr-only"
                    >
                        Client
                    </label>

                    <div class="relative">

                        <!-- Search Icon -->
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                                class="w-4 h-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>

                        <!-- Search Input -->
                        <input
                            type="search"
                            v-model="client_search"
                            id="client"
                            class="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500 outline-none"
                            placeholder="Client"
                        />

                    </div>
                </div>

                <!-- Status Search Bar -->
                <div>
                    <label
                        for="status"
                        class="block mb-2 text-sm font-medium text-gray-900 sr-only"
                    >
                        Status
                    </label>

                    <div class="relative">

                        <!-- Search Icon -->
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                                class="w-4 h-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>

                        <!-- Search Input -->
                        <input
                            type="search"
                            v-model="status_search"
                            id="status"
                            class="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500 outline-none"
                            placeholder="Status"
                        />

                    </div>
                </div>

                <!-- Division Search Bar -->
                <div>
                    <label
                        for="division"
                        class="block mb-2 text-sm font-medium text-gray-900 sr-only"
                    >
                        Division
                    </label>

                    <div class="relative">

                        <!-- Search Icon -->
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg
                                class="w-4 h-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>

                        <!-- Search Input -->
                        <input
                            type="search"
                            v-model="division_search"
                            id="division"
                            class="block w-full p-3 ps-9 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500 outline-none"
                            placeholder="Division"
                        />

                    </div>
                </div>



                
            </div>

            <div class="p-2">
                <button
                    type="submit"
                    @click="get_items"
                    class="text-white bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm p-2"
                    >
                    Search
                </button>
            </div>
        </div>

        <!-- THIS DISPLAYS THE SEARCH RESULTS TABLE ///////////////////////////////////////////////////////////////////-->
        <SectionTemplate v-if="items.length > 0" template-name="Unassign Devices">
            <div class="relative overflow-x-auto">
                <table class="w-full text-sm text-left rtl:text-right text-gray-500">
                    <thead class="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" class="px-6 py-3">
                                Brand
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Category
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Serial Number
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Inventory Number
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Model
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Status
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Client Name
                            </th>
                            <th scope="col" class="px-6 py-3">
                                Workbench
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item in paginatedItems" :key="item.devices_id" @dblclick="openDeviceDetails(item.serial_number, item.category)" class="bg-white cursor-pointer border-b border-gray-200 hover:bg-gray-200">
                            <td scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                {{ item.brand }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.category }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.serial_number }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.inventory_number }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.model }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.status_description }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.client_name }}
                            </td>
                            <td class="px-6 py-4">
                                {{ item.workbench_id }}
                            </td>
                            <td class="px-6 py-4 inline-block align-middle">
                                    <button @click="openUnassignModal(item.serial_number, item.workbench_id)" class="material-icons !text-4xl text-gray-500 hover:text-blue-500 cursor-pointer"> 
                                    person_remove
                                    </button>
                            </td>
                        </tr>

                    </tbody>
                </table>

                <!-- Pagination component -->
                <div class="pagination-overall-container">
                    <vue-awesome-paginate
                    :total-items="items.length"
                    :items-per-page="itemsPerPage"
                    :max-pages-shown="10"
                    :show-ending-buttons="true"
                    :show-breakpoint-buttons="false"
                    v-model="currentPage"
                    paginate-buttons-class="paginate-buttons"
                    active-page-class="active-page"
                    />
                </div>
            </div>

        </SectionTemplate>

        <!-- THIS IS THE MODAL TO DELETE DEVICE -->
        <div v-show="showUnassignModal" @close="closeUnassignModal" class="fixed inset-0 z-60 bg-black/70 flex justify-center items-start">
            <div ref="unassignRef" class="p-2 w-5/10 z-50 mt-10 bg-gray-100 border-2 border-gray-600 rounded-md shadow-lg shadow-black">
                <!-- This is the error sign -->
                <div class="flex justify-center">
                    <span class="material-icons !text-7xl text-red-500"> 
                        error
                    </span>
                </div>

                <h1 class="text-2xl text-center font-bold p-2 text-black">
                    CONFIRM UNASSIGN
                </h1>

                <div class="p-2 flex justify-center">
                    <div class="flex flex-col w-full">
                        <div class="">
                            <h1 class="text-center"><span class="font-bold text-xl">Serial Number: {{ unassignSerial }}</span></h1>
                        </div>

                        <div v-if="workbench_devices.length > 0" class="max-h-60 overflow-y-auto">
                            <table class="w-full text-sm text-left rtl:text-right text-gray-500">
                                <thead class="sticky top-0 z-10 text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th scope="col" class="px-6 py-3">
                                            Brand
                                        </th>
                                        <th scope="col" class="px-6 py-3">
                                            Category
                                        </th>
                                        <th scope="col" class="px-6 py-3">
                                            Workbench
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="device in workbench_devices" :key="device.devices_id" @click="openDeviceDetails(device.serial_number, device.category)" class="hover:bg-blue-100 bg-white border-b border-gray-200 hover:bg-gray-200">
                                        <td scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                            {{ device.serial_number }}
                                        </td>
                                        <td class="px-6 py-4">
                                            {{ device.category }}
                                        </td>
                                        <td class="px-6 py-4">
                                            {{ device.workbench_id }}
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>

                        <div class="flex justify-between">
                            <button @click="confirmUnassignItem" class="mt-4 p-2 cursor-pointer bg-red-500 rounded-sm text-white font-bold hover:bg-blue-700">Unassign Item</button>
                            <button v-if="workbench_devices.length > 0" @click="confirmUnassignWorkbench(unassignWorkbenchID)" class="mt-4 p-2 cursor-pointer bg-red-500 rounded-sm text-white font-bold hover:bg-blue-700">Unassign Workbench</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        
    </div>

</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import axios from 'axios';
import SectionTemplate from '../SectionTemplate.vue';
import SearchBar from '../SearchBar.vue';
import AddItemButton from '../AddItemButton.vue';
import TextLabel from '../Fields/TextLabel.vue';
import { onClickOutside } from '@vueuse/core'
import {useBaseURLComposable} from '@/composable/useUrlcomposable'
import { useRouter } from 'vue-router';

import { option_field_class } from '@/utils/descriptions';

const router = useRouter();

const items = ref([]); // Store the search results (list of items)
const currentPage = ref(1)
const itemsPerPage = 10

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return items.value.slice(start, end);
});



const cart = ref([]); //Store the items in the cart


const showUnassignModal = ref(false);
const unassignSerial = ref();
const unassignWorkbenchID = ref();

const workbench_devices = ref([])

const device_type_search = ref();
const serial_number_search = ref();
const inventory_number_search = ref();
const client_search = ref();
const status_search = ref();
const division_search = ref();

async function get_items() {

    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-assigned-items/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                device_type: device_type_search.value,
                serial_number: serial_number_search.value,
                inventory_number: inventory_number_search.value,
                client: client_search.value,
                status: status_search.value,
                division: division_search.value,
            }
        });
        items.value = response.data
        console.log(items.value)
        
    } catch (error) {
        console.error(
        "Error creating item:",
        error.response?.data || error.message
        );
        console.error("Detail:", error.response?.data?.detail);

        alert("Failed to find item. Check console.");
    }
}





//THIS IS THE UNASSIGN SECTION/////////////////////////////////////////////////////////////////////////////
function closeUnassignModal() {
    showUnassignModal.value = false;

    unassignSerial.value = null;
    unassignWorkbenchID.value = null;
    workbench_devices.value = [];
}

async function openUnassignModal(serial_number, workbench_id) {
    console.log("Selected Item:", serial_number);
    console.log("Workbench ID:", workbench_id);

    unassignSerial.value = serial_number;
    unassignWorkbenchID.value = workbench_id;

    console.log(unassignWorkbenchID.value)

    showUnassignModal.value = true;


    try {
        if (workbench_id == null){
            return
        }

        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-items/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                workbench_id: workbench_id,
            }
        });

        workbench_devices.value = response.data
        console.log(workbench_devices.value)

    } catch (error) {
        if (error.response?.status === 401) {
            router.push({name: 'UserLogin' });
            alert("Please Log In Again")
        }
        console.error('Error creating item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }    
}

async function confirmUnassignItem() {
    try {
        console.log(unassignSerial)
        const token = localStorage.getItem('token');
        const response = await axios.post(`${useBaseURLComposable()}unassign-item/`, null, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                serial_number: unassignSerial.value,
            }
        });
        items.value = items.value.filter(item => item.serial_number !== unassignSerial.value)
        alert(response.data.message)
        console.log(response.data.message)
        closeUnassignModal()
    } catch (error) {
         const errorData = error.response?.data?.detail;

        console.error("Technical Error:", errorData?.error);

        alert(errorData?.message || "Failed to unassign devices");
    }
}

async function confirmUnassignWorkbench(workbench_id) {
    try {
        console.log(workbench_id)
        const token = localStorage.getItem('token');
        const response = await axios.post(`${useBaseURLComposable()}unassign-workbench/`, null, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                workbench_id: workbench_id,
            }
        });

        // items.value = items.value.filter(item => item.serial_number !== unassignSerial.value)

        const unassignedSerialNumbers = response.data.serial_numbers;

        console.log("unassignedSerialNumbers: ", unassignedSerialNumbers)

        items.value = items.value.filter(
            item => !unassignedSerialNumbers.includes(item.serial_number)
        );

        alert(response.data.message)
        console.log(response.data.message)
        console.log(response.data.serial_numbers)
        closeUnassignModal()

    } catch (error) {
         const errorData = error.response?.data?.detail;

        console.error("Technical Error:", errorData?.error);

        alert(errorData?.message || "Failed to unassign devices");
    }
}

// THIS IS THE DETAILS SECTION /////////////////////////////////////////////////////////////////
function openDeviceDetails(serial_number, category) {
    router.push({
        name: 'ViewItem',
        params: {
            serial_number: serial_number
        },
        query: {
            category: category
        }
    });
}

const unassignRef = ref(null)

onClickOutside(unassignRef, () => {
  if (showUnassignModal.value) {
    closeUnassignModal()
  }
})

onMounted(() => {
    get_items();
});




</script>


<style scoped>
.pagination-overall-container {
    display: flex;
    justify-content: center;
}

:global(.pagination-container) {
  display: flex;
  column-gap: 20px;
  padding: 20px;
}

:global(.paginate-buttons) {
  height: 40px;
  width: 40px;
  border-radius: 5px;
  cursor: pointer;
  background-color: white;
  border: 1px solid rgb(240, 240, 240);
  color: black;
}

:global(.paginate-buttons:hover) {
  background-color: #d8d8d8;
}

:global(.active-page) {
  background-color: #3498db;
  border: 1px solid #3498db;
  color: white;
}

:global(.active-page:hover) {
  background-color: #2988c8;
}
</style>