<template>
    <div class="mt-8 grid grid-cols-2 gap-x-6">

        <!-- Parish -->
        <div class="flex flex-row-reverse mb-6 group">
            <select
                :id="`${prefix}_parish`"
                :class="[option_field_class]"
                class="bg-white"
                v-model.number="parish"
                :required="required"
            >
                <option :value="null" class="text-blue-100"></option>

                <option
                    v-for="item in parishes"
                    :key="item.parish_id"
                    :value="item.parish_id"
                    class="text-black"
                >
                    {{ item.parish_name }}
                </option>
            </select>

            <TextLabel
                :labelFor="`${prefix}_parish`"
                fieldName="Parish"
                :required="required"
            />
        </div>

        <!-- Location Type -->
        <div class="flex flex-row-reverse mb-6 group">
            <select
                :id="`${prefix}_location_type`"
                :class="[option_field_class]"
                class="bg-white"
                v-model.number="locationType"
                :required="required"
            >
                <option :value="null" class="text-blue-100"></option>

                <option
                    v-for="item in locationTypes"
                    :key="item.ltype_id"
                    :value="item.ltype_id"
                    class="text-black"
                >
                    {{ item.ltype_name }}
                </option>
            </select>

            <TextLabel
                :labelFor="`${prefix}_location_type`"
                fieldName="Location Type"
                :required="required"
            />
        </div>

        <!-- Location -->
        <div class="flex flex-row-reverse mb-6 group">
            <select
                :id="`${prefix}_location`"
                :class="[option_field_class]"
                class="bg-white"
                v-model.number="location"
                :required="required"
            >
                <option :value="null" class="text-blue-100"></option>

                <option
                    v-for="item in locations"
                    :key="item.location_id"
                    :value="item.location_id"
                    class="text-black"
                >
                    {{ item.location_name }}
                </option>
            </select>

            <TextLabel
                :labelFor="`${prefix}_location`"
                fieldName="Location"
                :required="required"
            />
        </div>

        <!-- Division -->
        <div class="flex flex-row-reverse mb-6 group">
            <select
                :id="`${prefix}_division`"
                :class="[option_field_class]"
                class="bg-white"
                v-model.number="division"
                :required="required"
            >
                <option :value="null" class="text-blue-100"></option>

                <option
                    v-for="item in divisions"
                    :key="item.division_id"
                    :value="item.division_id"
                    class="text-black"
                >
                    {{ item.division_name }}
                </option>
            </select>

            <TextLabel
                :labelFor="`${prefix}_division`"
                fieldName="Division"
                :required="required"
            />
        </div>

        <!-- Unit -->
        <div class="flex flex-row-reverse mb-6 group">
            <select
                :id="`${prefix}_unit`"
                :class="[option_field_class]"
                class="bg-white"
                v-model.number="unit"
    
            >
                <option :value="null" class="text-blue-100"></option>

                <option
                    v-for="item in units"
                    :key="item.unit_id"
                    :value="item.unit_id"
                    class="text-black"
                >
                    {{ item.unit_name }}
                </option>
            </select>

            <TextLabel
                :labelFor="`${prefix}_unit`"
                fieldName="Unit"
            />
        </div>

        <!-- Branch -->
        <div class="flex flex-row-reverse mb-6 group">
            <select
                :id="`${prefix}_branch`"
                :class="[option_field_class]"
                class="bg-white"
                v-model.number="branch"
                :required="required"
            >
                <option :value="null" class="text-blue-100"></option>

                <option
                    v-for="item in branches"
                    :key="item.branch_id"
                    :value="item.branch_id"
                    class="text-black"
                >
                    {{ item.branch_name }}
                </option>
            </select>

            <TextLabel
                :labelFor="`${prefix}_branch`"
                fieldName="Branch"
                :required="required"
            />
        </div>

    </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

import TextLabel from '@/components/Fields/TextLabel.vue';

import {
    option_field_class,
    getParishes,
    getLocations,
    getLocationTypes,
    getDivisions,
    getBranches,
    getUnits,
    getParishLocations,
    getDivisionBranches,
    getLocationUnits
} from '@/utils/descriptions';


// Component props
defineProps({
    prefix: {
        type: String,
        required: true
    },
    required: {
        type: Boolean,
        default: true
    }
});


// Two-way bindings with the parent component
const parish = defineModel('parish');
const locationType = defineModel('locationType');
const location = defineModel('location');
const unit = defineModel('unit');
const division = defineModel('division');
const branch = defineModel('branch');


// Dropdown options
const parishes = ref([]);
const locationTypes = ref([]);
const locations = ref([]);
const units = ref([]);
const divisions = ref([]);
const branches = ref([]);

const loadingLocations = ref(false);
const loadingUnits = ref(false);
const loadingBranches = ref(false);


// Load independent dropdown options
onMounted(async () => {
    try {
        [
            parishes.value,
            locationTypes.value,
            divisions.value
        ] = await Promise.all([
            getParishes(),
            getLocationTypes(),
            getDivisions()
        ]);

    } catch (err) {
        console.error("Failed to load location options:", err);
    }
});


// Watch for parish changes
watch(parish, async (newParish, oldParish, onCleanup) => {

    let cancelled = false;

    onCleanup(() => {
        cancelled = true;
    });

    loadingLocations.value = true;

    try {
        const results = newParish == null
            ? await getLocations()
            : await getParishLocations(newParish);

        if (cancelled) return;

        locations.value = results;

        // Clear the selected location if it is no longer valid
        if (
            location.value != null &&
            !locations.value.some(
                item => Number(item.location_id) === Number(location.value)
            )
        ) {
            location.value = null;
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

}, { immediate: true });


// Watch for division changes
watch(division, async (newDivision, oldDivision, onCleanup) => {

    let cancelled = false;

    onCleanup(() => {
        cancelled = true;
    });

    loadingBranches.value = true;

    try {
        const results = newDivision == null
            ? await getBranches()
            : await getDivisionBranches(newDivision);

        if (cancelled) return;

        branches.value = results;

        // Clear the selected branch if it is no longer valid
        if (
            branch.value != null &&
            !branches.value.some(
                item => Number(item.branch_id) === Number(branch.value)
            )
        ) {
            branch.value = null;
        }

    } catch (err) {
        if (!cancelled) {
            console.error("Failed to load branches:", err);
        }

    } finally {
        if (!cancelled) {
            loadingBranches.value = false;
        }
    }

}, { immediate: true });

// Watch for location changes
watch(location, async (newLocation, oldLocation, onCleanup) => {

    let cancelled = false;

    onCleanup(() => {
        cancelled = true;
    });

    loadingUnits.value = true;

    units.value = [];

    // Clear the selected unit when the location changes
    if (
        oldLocation !== undefined &&
        Number(newLocation) !== Number(oldLocation)
    ) {
        unit.value = null;
    }

    try {
        const results = newLocation == null
            ? []
            : await getLocationUnits(newLocation);

        if (cancelled) return;

        units.value = results;

        // Clear the selected unit if it is no longer valid
        if (
            unit.value != null &&
            !units.value.some(
                item => Number(item.unit_id) === Number(unit.value)
            )
        ) {
            unit.value = null;
        }

    } catch (err) {
        if (!cancelled) {
            unit.value = null;
            console.error("Failed to load units:", err);
        }

    } finally {
        if (!cancelled) {
            loadingUnits.value = false;
        }
    }

}, { immediate: true });

</script>