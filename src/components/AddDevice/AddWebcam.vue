<template>
<AddTemplate templateName="Webcam">
    <form @submit.prevent="addWebcam()" class="space-y-4">
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="webcam_brand" labelFor="webcam_brand" fieldName="Brand: " v-model="webcam_brand" :required="true"/>

            <TextField id="webcam_model" labelFor="webcam_model" fieldName="Model: " v-model="webcam_model" :required="true"/>

            <TextField id="webcam_serial_number" labelFor="webcam_serial_number" fieldName="Serial Number: " v-model="webcam_serial_number" :required="true"/>

            <TextField id="webcam_inventory_number" labelFor="webcam_inventory_number" fieldName="Inventory Number: " v-model="webcam_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="webcam_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="webcam_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="webcam_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="webcam_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="webcam_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="webcam_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="webcam_supplier_name" labelFor="webcam_supplier_name" fieldName="Supplier Name: " v-model="webcam_supplier_name"/>

            <TextField id="webcam_device_cost" labelFor="webcam_device_cost" fieldName="Device Cost: " v-model="webcam_device_cost"/>

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="webcam_file_input" type="file" multiple>
                <TextLabel labelFor="webcam_file_input" fieldName="Upload File: "/>
            </div> -->

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="webcam_file_input" type="file" multiple>
                <TextLabel labelFor="webcam_file_input" fieldName="Upload File: "/>
            </div> -->

            <div class="flex flex-row-reverse mb-6 group">
                <select id="webcam_status" :class="[option_field_class]" class="bg-white" v-model.number="webcam_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="webcam_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <LocationOptions
            prefix="webcam"
            v-model:parish="webcam_parish"
            v-model:location-type="webcam_location_type"
            v-model:location="webcam_location"
            v-model:unit="webcam_unit"
            v-model:division="webcam_division"
            v-model:branch="webcam_branch"
        />
        
        <CommentField id="webcam_comment" labelFor="webcam_comment" fieldName="Comment: " v-model="webcam_comment"/>
        
        <DeviceAttachments
            prefix="webcam"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="webcam_workbench" :class="[option_field_class]" class="bg-white" v-model.number="webcam_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="webcam_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetWebcamForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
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

const webcamRefs = {};

fieldNames.forEach(name => {
    const key = `webcam_${name}`;
    const saved = localStorage.getItem(`${key}_val`);
    /* webcamRefs[key] = ref(saved || null); */
    webcamRefs[key] = ref(saved === null || saved === "" || saved === "null" ? null : saved);

    watch(webcamRefs[key], val => {
        localStorage.setItem(`${key}_val`, val == null ? "" : String(val));
    });
}); 

const {
    webcam_brand,
    webcam_model,
    webcam_serial_number,
    webcam_inventory_number,
    webcam_delivery_date,
    webcam_deployment_date,
    webcam_bos_date,
    webcam_supplier_name,
    webcam_device_cost,
    webcam_status,
    webcam_parish,
    webcam_location_type,
    webcam_location,
    webcam_unit,
    webcam_division,
    webcam_branch,
    webcam_comment,
    webcam_workbench,
} = webcamRefs;



function resetWebcamForm() {

    if (submittingDevice.value) return;

    Object.keys(webcamRefs).forEach(key => {

        webcamRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}


async function addWebcam() {
    if (submittingDevice.value) return;

    const webcam = {
        category: "Webcam",
        division_id: webcam_division.value,
        brand: webcam_brand.value,
        model: webcam_model.value,
        serial_number: webcam_serial_number.value,
        inventory_number: webcam_inventory_number.value,
        delivery_date: formatDate(webcam_delivery_date.value),
        deployment_date: formatDate(webcam_deployment_date.value),
        bos_date: formatDate(webcam_bos_date.value),
        supplier_name: webcam_supplier_name.value,
        device_cost: Number(webcam_device_cost.value),
        status_id: webcam_status.value,

        parish_id: webcam_parish.value,
        ltype_id: webcam_location_type.value,
        location_id: webcam_location.value,
        unit_id: webcam_unit.value,
        division_id: webcam_division.value,
        branch_id: webcam_branch.value,
        comment: webcam_comment.value,
        workbench_id: webcam_workbench.value,
    }

    for (const key in webcam) {
        if (webcam[key] === undefined || webcam[key] === "") {
            webcam[key] = null;
        }
    }

    if (webcam.delivery_date > webcam.deployment_date) {
        alert("Deployment Date must be earlier than Delivery Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE WEBCAM
            const response = await axios.post(
                `${useBaseURLComposable()}add-webcam/`,
                webcam,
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
                    "The webcam was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the webcam again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add webcam"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}

</script>