<template>
    <SectionTemplate templateName="Edit Locations">

        <form @submit.prevent="" class="space-y-4 w-1/2">

            <!-- PARISH -->
            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="settings_location_parish"
                    fieldName="Select Parish"
                />

                <select
                    id="settings_location_parish"
                    :class="[option_field_class]"
                    class="bg-white"
                    v-model.number="selectedParish"
                >
                    <option :value="null"></option>

                    <option
                        v-for="parish in parishes"
                        :key="parish.parish_id"
                        :value="parish.parish_id"
                        class="text-black"
                    >
                        {{ parish.parish_name }}
                    </option>

                </select>

            </div>

            <!-- LOCATION -->
            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="locations_input"
                    fieldName="Enter Location Name"
                />

                <input
                    list="settings_locations"
                    id="locations_input"
                    :class="[option_field_class]"
                    v-model="selectedLocation"
                    :disabled="selectedParish == null || loadingLocations || processing"
                />

                <datalist id="settings_locations">

                    <option
                        v-for="location in locations"
                        :key="location.location_id"
                        :value="location.location_name"
                        class="text-black"
                    >
                        {{ location.location_name }}
                    </option>

                </datalist>

            </div>

            <!-- BUTTONS -->
            <div class="flex justify-around">

                <button
                    type="button"
                    @click="add_location(selectedLocation)"
                    :disabled="processing || loadingLocations"
                    class="material-icons !text-4xl text-white cursor-pointer content-center w-1/5 py-2 px-4 bg-blue-500 hover:bg-blue-700 font-semibold rounded-md shadow focus:outline-none focus:ring-2 disabled:opacity-50"
                >
                    add
                </button>

                <button
                    type="button"
                    @click="remove_location(selectedLocation)"
                    :disabled="processing || loadingLocations"
                    class="material-icons !text-4xl text-white cursor-pointer content-center w-1/5 py-2 px-4 bg-blue-500 hover:bg-blue-700 font-semibold rounded-md shadow focus:outline-none focus:ring-2 disabled:opacity-50"
                >
                    delete
                </button>

            </div>

        </form>

    </SectionTemplate>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import axios from 'axios';

import SectionTemplate from '@/components/SectionTemplate.vue';
import TextLabel from '../Fields/TextLabel.vue';

import {
    getParishes,
    getParishLocations,
    option_field_class
} from '@/utils/descriptions';

import { useBaseURLComposable } from '@/composable/useUrlcomposable';


const parishes = ref([]);
const locations = ref([]);

const selectedParish = ref(null);
const selectedLocation = ref(null);

const loadingLocations = ref(false);
const processing = ref(false);


onMounted(async () => {
    try {
        parishes.value = await getParishes();

    } catch (err) {
        console.error("Failed to load parishes:", err);
    }
});


// Retrieve locations when the parish changes
watch(selectedParish, async (newParish, oldParish, onCleanup) => {

    let cancelled = false;

    onCleanup(() => {
        cancelled = true;
    });

    selectedLocation.value = null;
    locations.value = [];
    loadingLocations.value = true;

    try {

        if (newParish == null) {
            return;
        }

        const results = await getParishLocations(newParish);

        if (!cancelled) {
            locations.value = results ?? [];
        }

    } catch (err) {

        if (!cancelled) {
            console.error("Failed to load locations:", err);
        }

    } finally {

        if (!cancelled) {
            loadingLocations.value = false;
        }

    }

});


// Add Location
async function add_location(locationText) {

    if (processing.value) return;

    if (selectedParish.value == null) {
        alert("Please Select a Parish");
        return;
    }

    if (!locationText?.trim()) {
        alert("Please Enter a Location Name");
        return;
    }

    const parishId = selectedParish.value;

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.post(
            `${useBaseURLComposable()}add-location/`,
            {
                location_name: locationText.trim(),
                parish_id: parishId
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (selectedParish.value === parishId) {

            const results = await getParishLocations(parishId);

            if (selectedParish.value === parishId) {
                locations.value = results ?? [];
                selectedLocation.value = null;
            }

        }

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error adding location:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to add location. Check console."
        );

    } finally {
        processing.value = false;
    }

}


// Remove Location
async function remove_location(locationText) {

    if (processing.value) return;

    if (selectedParish.value == null) {
        alert("Please Select a Parish");
        return;
    }

    if (!locationText?.trim()) {
        alert("Please Enter a Location Name");
        return;
    }

    if (!confirm(`Are you sure you want to delete ${locationText}?`)) {
        return;
    }

    const parishId = selectedParish.value;

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.delete(
            `${useBaseURLComposable()}delete-location/`,
            {
                params: {
                    location_name: locationText.trim(),
                    parish_id: parishId
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (selectedParish.value === parishId) {

            const results = await getParishLocations(parishId);

            if (selectedParish.value === parishId) {
                locations.value = results ?? [];
                selectedLocation.value = null;
            }

        }

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error deleting location:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to delete location. Check console."
        );

    } finally {
        processing.value = false;
    }

}

</script>