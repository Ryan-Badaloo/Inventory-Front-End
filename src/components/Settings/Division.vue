<template>
    <SectionTemplate templateName="Edit Divisions">

        <form @submit.prevent="" class="space-y-4 w-1/2">

            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="divisions_input"
                    fieldName="Enter Division Name"
                />

                <input
                    list="settings_divisions"
                    id="divisions_input"
                    :class="[option_field_class]"
                    v-model="selectedDivision"
                    :disabled="processing"
                />

                <datalist id="settings_divisions">

                    <option
                        v-for="division in divisions"
                        :key="division.division_id"
                        :value="division.division_name"
                        class="text-black"
                    >
                        {{ division.division_name }}
                    </option>

                </datalist>

            </div>

            <div class="flex justify-around">

                <button
                    type="button"
                    @click="add_division(selectedDivision)"
                    :disabled="processing"
                    class="material-icons !text-4xl text-white cursor-pointer content-center w-1/5 py-2 px-4 bg-blue-500 hover:bg-blue-700 font-semibold rounded-md shadow focus:outline-none focus:ring-2 disabled:opacity-50"
                >
                    add
                </button>

                <button
                    type="button"
                    @click="remove_division(selectedDivision)"
                    :disabled="processing"
                    class="material-icons !text-4xl text-white cursor-pointer content-center w-1/5 py-2 px-4 bg-blue-500 hover:bg-blue-700 font-semibold rounded-md shadow focus:outline-none focus:ring-2 disabled:opacity-50"
                >
                    delete
                </button>

            </div>

        </form>

    </SectionTemplate>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

import SectionTemplate from '@/components/SectionTemplate.vue';
import TextLabel from '../Fields/TextLabel.vue';

import {
    getDivisions,
    option_field_class
} from '@/utils/descriptions';

import { useBaseURLComposable } from '@/composable/useUrlcomposable';


const divisions = ref([]);
const selectedDivision = ref(null);

const processing = ref(false);


onMounted(async () => {

    try {
        divisions.value = await getDivisions();

    } catch (err) {
        console.error("Failed to load divisions:", err);
    }

});


// Add Division
async function add_division(divisionText) {

    if (processing.value) return;

    if (!divisionText?.trim()) {
        alert("Please Enter a Division Name");
        return;
    }

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.post(
            `${useBaseURLComposable()}add-division/`,
            {
                division_name: divisionText.trim()
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        divisions.value = await getDivisions();

        selectedDivision.value = null;

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error adding division:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to add division. Check console."
        );

    } finally {
        processing.value = false;
    }

}


// Remove Division
async function remove_division(divisionText) {

    if (processing.value) return;

    if (!divisionText?.trim()) {
        alert("Please Enter a Division Name");
        return;
    }

    if (!confirm(`Are you sure you want to delete ${divisionText}?`)) {
        return;
    }

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.delete(
            `${useBaseURLComposable()}delete-division/`,
            {
                params: {
                    division_name: divisionText.trim()
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        divisions.value = await getDivisions();

        selectedDivision.value = null;

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error deleting division:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to delete division. Check console."
        );

    } finally {
        processing.value = false;
    }

}

</script>