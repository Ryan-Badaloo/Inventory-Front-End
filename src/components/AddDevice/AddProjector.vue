<template>
<AddTemplate templateName="Projector">
    <form @submit.prevent="addProjector()" class="space-y-4">
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="projector_brand" labelFor="projector_brand" fieldName="Brand: " v-model="projector_brand" :required="true"/>

            <TextField id="projector_model" labelFor="projector_model" fieldName="Model: " v-model="projector_model" :required="true"/>

            <TextField id="projector_serial_number" labelFor="projector_serial_number" fieldName="Serial Number: " v-model="projector_serial_number" :required="true"/>

            <TextField id="projector_inventory_number" labelFor="projector_inventory_number" fieldName="Inventory Number: " v-model="projector_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="projector_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="projector_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="projector_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="projector_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="projector_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="projector_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="projector_supplier_name" labelFor="projector_supplier_name" fieldName="Supplier Name: " v-model="projector_supplier_name"/>

            <TextField id="projector_device_cost" labelFor="projector_device_cost" fieldName="Device Cost: " v-model="projector_device_cost"/>

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="projector_file_input" type="file" multiple>
                <TextLabel labelFor="projector_file_input" fieldName="Upload File: "/>
            </div> -->

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="projector_file_input" type="file" multiple>
                <TextLabel labelFor="projector_file_input" fieldName="Upload File: "/>
            </div> -->

            <div class="flex flex-row-reverse mb-6 group">
                <select id="projector_status" :class="[option_field_class]" class="bg-white" v-model.number="projector_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="projector_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <LocationOptions
            prefix="projector"
            v-model:parish="projector_parish"
            v-model:location-type="projector_location_type"
            v-model:location="projector_location"
            v-model:unit="projector_unit"
            v-model:division="projector_division"
            v-model:branch="projector_branch"
        />
        
        <CommentField id="projector_comment" labelFor="projector_comment" fieldName="Comment: " v-model="projector_comment"/>
        
        <DeviceAttachments
            prefix="projector"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="projector_workbench" :class="[option_field_class]" class="bg-white" v-model.number="projector_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="projector_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetProjectorForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
                Refresh
            </button>
        </div>
    </form> 
</AddTemplate>
</template>


<script setup>
import { ref, watch, onMounted } from 'vue';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import axios from 'axios';
import {useBaseURLComposable} from '@/composable/useUrlcomposable'

import { getWorkbenches, getStatuses, getDivisions, option_field_class, date_field_class, getLocations, getParishes, getLocationTypes, getParishLocations, getParishDivisions, getLocationParishes, getLocationDivisions, getBranches, getDivisionBranches } from '@/utils/descriptions';

import AddItemButton from '@/components/AddItemButton.vue';
import TextField from '@/components/Fields/TextField.vue';
import TextLabel from '@/components/Fields/TextLabel.vue';
import AddTemplate from '../SectionTemplate.vue';
import LocationOptions from './LocationOptions.vue';
import CommentField from '../Fields/CommentField.vue';
import DeviceAttachments from './DeviceAttachments.vue';

import { uploadDeviceFiles } from '@/utils/deviceFiles';

const workbenches = ref([])
const branches = ref([])
const statuses = ref([])
const divisions = ref([])
const locations = ref([])
const parishes = ref([])
const locationTypes = ref([])
const selectedFiles = ref([]);

const submittingDevice = ref(false);

onMounted(async () => {
  try {
    workbenches.value = await getWorkbenches();

    statuses.value = await getStatuses();

    divisions.value = await getDivisions();

    branches.value = await getBranches();

    locations.value = await getLocations();

    parishes.value = await getParishes();
    
    locationTypes.value = await getLocationTypes();

  } catch (err) {
    console.error("Failed to load something", err);
  }
});

const fieldNames = [
  "brand", "model", "serial_number", "inventory_number",
  "delivery_date", "deployment_date", "bos_date", "supplier_name", "device_cost", "status",
  "parish", "location_type", "location", "unit",
  "division", "branch", "comment", "workbench"
];

const projectorRefs = {};

fieldNames.forEach(name => {
    const key = `projector_${name}`;
    const saved = localStorage.getItem(`${key}_val`);
    /* projectorRefs[key] = ref(saved || null); */
    projectorRefs[key] = ref(saved === null || saved === "" || saved === "null" ? null : saved);

    watch(projectorRefs[key], val => {
        localStorage.setItem(`${key}_val`, val == null ? "" : String(val));
    });
}); 

const {
    projector_brand,
    projector_model,
    projector_serial_number,
    projector_inventory_number,
    projector_delivery_date,
    projector_deployment_date,
    projector_bos_date,
    projector_supplier_name,
    projector_device_cost,
    projector_status,
    projector_parish,
    projector_location_type,
    projector_location,
    projector_unit,
    projector_division,
    projector_branch,
    projector_comment,
    projector_workbench,
} = projectorRefs;



function resetProjectorForm() {

    if (submittingDevice.value) return;

    Object.keys(projectorRefs).forEach(key => {

        projectorRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}


async function addProjector() {
    if (submittingDevice.value) return;
    const projector = {
        category: "Projector",
        division_id: projector_division.value,
        brand: projector_brand.value,
        model: projector_model.value,
        serial_number: projector_serial_number.value,
        inventory_number: projector_inventory_number.value,
        delivery_date: formatDate(projector_delivery_date.value),
        deployment_date: formatDate(projector_deployment_date.value),
        bos_date: formatDate(projector_bos_date.value),
        supplier_name: projector_supplier_name.value,
        device_cost: Number(projector_device_cost.value),
        status_id: projector_status.value,

        parish_id: projector_parish.value,
        ltype_id: projector_location_type.value,
        location_id: projector_location.value,
        unit_id: projector_unit.value,
        division_id: projector_division.value,
        branch_id: projector_branch.value,
        comment: projector_comment.value,
        workbench_id: projector_workbench.value,
    }

    for (const key in projector) {
        if (projector[key] === undefined || projector[key] === "") {
            projector[key] = null;
        }
    }

    if (projector.delivery_date > projector.deployment_date) {
        alert("Deployment Date must be earlier than Delivery Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE PROJECTOR
            const response = await axios.post(
                `${useBaseURLComposable()}add-projector/`,
                projector,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            createdDeviceId = response.data.devices_id;

            // STEP 2: UPLOAD ATTACHMENTS
            if (selectedFiles.value.length > 0) {

                if (!createdDeviceId) {

                    throw new Error(
                        "The backend did not return the device ID."
                    );

                }

                await uploadDeviceFiles(
                    createdDeviceId,
                    selectedFiles.value
                );

            }

            // STEP 3: DISPLAY SUCCESS MESSAGE
            alert(response.data.message);

            console.log("Item has been added successfully");

            selectedFiles.value = [];

        } catch (error) {

            const errorData = error.response?.data?.detail;

            console.error(
                "Technical Error:",
                errorData || error.message
            );

            if (createdDeviceId !== null) {

                alert(
                    "The projector was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the projector again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add projector"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}

</script>