<template>
    <SectionTemplate templateName="Edit Branches">

        <form @submit.prevent="" class="space-y-4 w-1/2">

            <!-- DIVISION -->
            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="settings_branch_division"
                    fieldName="Select Division"
                />

                <select
                    id="settings_branch_division"
                    :class="[option_field_class]"
                    class="bg-white"
                    v-model.number="selectedDivision"
                >
                    <option :value="null"></option>

                    <option
                        v-for="division in divisions"
                        :key="division.division_id"
                        :value="division.division_id"
                        class="text-black"
                    >
                        {{ division.division_name }}
                    </option>

                </select>

            </div>

            <!-- BRANCH -->
            <div class="flex mb-6 group">

                <TextLabel
                    labelFor="branches_input"
                    fieldName="Enter Branch Name"
                />

                <input
                    list="settings_branches"
                    id="branches_input"
                    :class="[option_field_class]"
                    v-model="selectedBranch"
                    :disabled="selectedDivision == null || loadingBranches || processing"
                />

                <datalist id="settings_branches">

                    <option
                        v-for="branch in branches"
                        :key="branch.branch_id"
                        :value="branch.branch_name"
                        class="text-black"
                    >
                        {{ branch.branch_name }}
                    </option>

                </datalist>

            </div>

            <!-- BUTTONS -->
            <div class="flex justify-around">

                <button
                    type="button"
                    @click="add_branch(selectedBranch)"
                    :disabled="processing || loadingBranches"
                    class="material-icons !text-4xl text-white cursor-pointer content-center w-1/5 py-2 px-4 bg-blue-500 hover:bg-blue-700 font-semibold rounded-md shadow focus:outline-none focus:ring-2 disabled:opacity-50"
                >
                    add
                </button>

                <button
                    type="button"
                    @click="remove_branch(selectedBranch)"
                    :disabled="processing || loadingBranches"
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
    getDivisions,
    getDivisionBranches,
    option_field_class
} from '@/utils/descriptions';

import { useBaseURLComposable } from '@/composable/useUrlcomposable';


const divisions = ref([]);
const branches = ref([]);

const selectedDivision = ref(null);
const selectedBranch = ref(null);

const loadingBranches = ref(false);
const processing = ref(false);


onMounted(async () => {

    try {
        divisions.value = await getDivisions();

    } catch (err) {
        console.error("Failed to load divisions:", err);
    }

});


// Retrieve branches when the division changes
watch(selectedDivision, async (newDivision, oldDivision, onCleanup) => {

    let cancelled = false;

    onCleanup(() => {
        cancelled = true;
    });

    selectedBranch.value = null;
    branches.value = [];
    loadingBranches.value = true;

    try {

        if (newDivision == null) {
            return;
        }

        const results = await getDivisionBranches(newDivision);

        if (!cancelled) {
            branches.value = results ?? [];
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

});


// Add Branch
async function add_branch(branchText) {

    if (processing.value) return;

    if (selectedDivision.value == null) {
        alert("Please Select a Division");
        return;
    }

    if (!branchText?.trim()) {
        alert("Please Enter a Branch Name");
        return;
    }

    const divisionId = selectedDivision.value;

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.post(
            `${useBaseURLComposable()}add-branch/`,
            {
                branch_name: branchText.trim(),
                division_id: divisionId
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (selectedDivision.value === divisionId) {

            const results = await getDivisionBranches(divisionId);

            if (selectedDivision.value === divisionId) {
                branches.value = results ?? [];
                selectedBranch.value = null;
            }

        }

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error adding branch:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to add branch. Check console."
        );

    } finally {
        processing.value = false;
    }

}


// Remove Branch
async function remove_branch(branchText) {

    if (processing.value) return;

    if (selectedDivision.value == null) {
        alert("Please Select a Division");
        return;
    }

    if (!branchText?.trim()) {
        alert("Please Enter a Branch Name");
        return;
    }

    if (!confirm(`Are you sure you want to delete ${branchText}?`)) {
        return;
    }

    const divisionId = selectedDivision.value;

    processing.value = true;

    try {

        const token = localStorage.getItem('token');

        const response = await axios.delete(
            `${useBaseURLComposable()}delete-branch/`,
            {
                params: {
                    branch_name: branchText.trim(),
                    division_id: divisionId
                },
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (selectedDivision.value === divisionId) {

            const results = await getDivisionBranches(divisionId);

            if (selectedDivision.value === divisionId) {
                branches.value = results ?? [];
                selectedBranch.value = null;
            }

        }

        alert(response.data.message);

    } catch (error) {

        console.error(
            "Error deleting branch:",
            error.response?.data || error.message
        );

        alert(
            error.response?.data?.detail?.message ||
            "Failed to delete branch. Check console."
        );

    } finally {
        processing.value = false;
    }

}

</script>