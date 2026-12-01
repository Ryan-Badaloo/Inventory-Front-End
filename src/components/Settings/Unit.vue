<template>
    <SectionTemplate templateName="Edit Units">

        <form @submit.prevent="" class="space-y-4 w-1/2">

            <!-- LOCATION -->
            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="settings_unit_location"
                    fieldName="Select Location"
                />

                <select
                    id="settings_unit_location"
                    :class="[option_field_class]"
                    class="bg-white"
                    v-model.number="selectedLocation"
                >
                    <option :value="null"></option>

                    <option
                        v-for="location in locations"
                        :key="location.location_id"
                        :value="location.location_id"
                        class="text-black"
                    >
                        {{ location.location_name }}
                    </option>

                </select>

            </div>

            <!-- UNIT -->
            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="units_input"
                    fieldName="Enter Unit Name"
                />

                <input
                    list="settings_units"
                    id="units_input"
                    :class="[option_field_class]"
                    v-model="selectedUnit"
                    :disabled="selectedLocation == null || loadingUnits || processing"
                />

                <datalist id="settings_units">

                    <option
                        v-for="unit in units"
                        :key="unit.unit_id"
                        :value="unit.unit_name"
                        class="text-black"
                    >
                        {{ unit.unit_name }}
                    </option>

                </datalist>

            </div>

            <!-- BUTTONS -->
            <div class="flex justify-around">

                <button
                    type="button"
                    @click="add_unit(selectedUnit)"
                    :disabled="processing || loadingUnits"
                    class="material-icons !text-4xl text-white cursor-pointer content-center w-1/5 py-2 px-4 bg-blue-500 hover:bg-blue-700 font-semibold rounded-md shadow focus:outline-none focus:ring-2 disabled:opacity-50"
                >
                    add
                </button>

                <button
                    type="button"
                    @click="remove_unit(selectedUnit)"
                    :disabled="processing || loadingUnits"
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
    getLocations,
    getLocationUnits,
    option_field_class
} from '@/utils/descriptions';

import { useBaseURLComposable } from '@/composable/useUrlcomposable';


const locations = ref([]);
const units = ref([]);

const selectedLocation = ref(null);
const selectedUnit = ref(null);

const loadingUnits = ref(false);
const processing = ref(false);


onMounted(async () => {

    try {
        locations.value = await getLocations();

    } catch (err) {
        console.error("Failed to load locations:", err);
    }

});


// Retrieve units when the location changes
watch(selectedLocation, async (newLocation, oldLocation, onCleanup) => {

    let cancelled = false;

    onCleanup(() => {
        cancelled = true;
    });

    selectedUnit.value = null;
    units.value = [];
    loadingUnits.value = true;

    try {

        if (newLocation == null) {
            return;
        }

        const results = await getLocationUnits(newLocation);

        if (!cancelled) {
            units.value = results ?? [];
        }

    } catch (err) {

        if (!cancelled) {
            console.error("Failed to load units:", err);
        }

    } finally {

        if (!cancelled) {
            loadingUnits.value = false;
        }

    }

});


// Add Unit
async function add_unit(unitText) {

    if (processing.value) return;

    if (selectedLocation.value == null) {
        alert("Please Select a Location");
        return;
    }

    if (!unitText?.trim()) {
        alert("Please Enter a Unit Name");
        return;
    }

    const locationId = selectedLocation.value;

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.post(
            `${useBaseURLComposable()}add-unit/`,
            {
                unit_name: unitText.trim(),
                location_id: locationId
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (selectedLocation.value === locationId) {

            const results = await getLocationUnits(locationId);

            if (selectedLocation.value === locationId) {
                units.value = results ?? [];
                selectedUnit.value = null;
            }

        }

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error adding unit:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to add unit. Check console."
        );

    } finally {
        processing.value = false;
    }

}


// Remove Unit
async function remove_unit(unitText) {

    if (processing.value) return;

    if (selectedLocation.value == null) {
        alert("Please Select a Location");
        return;
    }

    if (!unitText?.trim()) {
        alert("Please Enter a Unit Name");
        return;
    }

    if (!confirm(`Are you sure you want to delete ${unitText}?`)) {
        return;
    }

    const locationId = selectedLocation.value;

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.delete(
            `${useBaseURLComposable()}delete-unit/`,
            {
                params: {
                    unit_name: unitText.trim(),
                    location_id: locationId
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (selectedLocation.value === locationId) {

            const results = await getLocationUnits(locationId);

            if (selectedLocation.value === locationId) {
                units.value = results ?? [];
                selectedUnit.value = null;
            }

        }

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error deleting unit:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to delete unit. Check console."
        );

    } finally {
        processing.value = false;
    }

}

</script>