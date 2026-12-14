<template>
<AddTemplate templateName="Scanner">
    <form @submit.prevent="createScanner()" class="space-y-4">
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="scanner_brand" labelFor="scanner_brand" fieldName="Brand: " v-model="scanner_brand" :required="true"/>

            <TextField id="scanner_model" labelFor="scanner_model" fieldName="Model: " v-model="scanner_model" :required="true"/>

            <TextField id="scanner_serial_number" labelFor="scanner_serial_number" fieldName="Serial Number: " v-model="scanner_serial_number" :required="true"/>

            <TextField id="scanner_inventory_number" labelFor="scanner_inventory_number" fieldName="Inventory Number: " v-model="scanner_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="scanner_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="scanner_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="scanner_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="scanner_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="scanner_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="scanner_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="scanner_supplier_name" labelFor="scanner_supplier_name" fieldName="Supplier Name: " v-model="scanner_supplier_name"/>

            <TextField id="scanner_device_cost" labelFor="scanner_device_cost" fieldName="Device Cost: " v-model="scanner_device_cost"/>


            <div class="flex flex-row-reverse mb-6 group">
                <select id="scanner_status" :class="[option_field_class]" class="bg-white" v-model.number="scanner_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="scanner_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="scanner_mac_address" labelFor="scanner_mac_address" fieldName="Mac Address: " v-model="scanner_mac_address" :required="true"/>

            <TextField id="scanner_ip_address" labelFor="scanner_ip_address" fieldName="IP Address: " v-model="scanner_ip_address"/>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="scanner_connection_type" :class="[option_field_class]" class="bg-white" v-model.number="scanner_connection_type" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="ctype in connection_types" :key="ctype.ctype_id" :value=ctype.ctype_id class="text-black">{{ ctype.ctype_description }}</option>
                </select>
                <TextLabel labelFor="scanner_connection_type" fieldName="Connection Type: " :required="true"/>
            </div>

        </div>

        <LocationOptions
            prefix="scanner"
            v-model:parish="scanner_parish"
            v-model:location-type="scanner_location_type"
            v-model:location="scanner_location"
            v-model:unit="scanner_unit"
            v-model:division="scanner_division"
            v-model:branch="scanner_branch"
        />

        <CommentField id="scanner_comment" labelFor="scanner_comment" fieldName="Comment: " v-model="scanner_comment"/>
        
        <DeviceAttachments
            prefix="scanner"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="scanner_workbench" :class="[option_field_class]" class="bg-white" v-model.number="scanner_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="scanner_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetScannerForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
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

import { getWorkbenches, getStatuses, getConnectionTypes, getDivisions, option_field_class, date_field_class, getLocations, getParishes, getLocationTypes, getParishLocations, getParishDivisions, getLocationParishes, getLocationDivisions, getBranches, getDivisionBranches } from '@/utils/descriptions';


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
const connection_types = ref([])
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

    connection_types.value = await getConnectionTypes();

    divisions.value = await getDivisions();

    branches.value = await getBranches();

    locations.value = await getLocations();

    parishes.value = await getParishes();
    
    locationTypes.value = await getLocationTypes();

    } catch (err) {
        console.error("Failed to load statuses", err);
    }
});

const fieldNames = [
  "brand", "model", "serial_number", "inventory_number",
  "delivery_date", "deployment_date",, "bos_date", "supplier_name", "device_cost", "status",
  "mac_address", "ip_address", "connection_type",
  "parish", "location_type", "location", "unit",
  "division", "branch", "comment", "workbench"
];

const scannerRefs = {};

fieldNames.forEach(name => {
    const key = `scanner_${name}`;
    const saved = localStorage.getItem(`${key}_val`);
    /* scannerRefs[key] = ref(saved || null); */
    scannerRefs[key] = ref(saved === null || saved === "" || saved === "null" ? null : saved);

    watch(scannerRefs[key], val => {
        localStorage.setItem(`${key}_val`, val == null ? "" : String(val));
    });
});

const {
    scanner_brand,
    scanner_model,
    scanner_serial_number,
    scanner_inventory_number,
    scanner_delivery_date,
    scanner_deployment_date,
    scanner_bos_date,
    scanner_supplier_name,
    scanner_device_cost,
    scanner_status,
    scanner_mac_address, 
    scanner_ip_address,
    scanner_connection_type,
    scanner_parish,
    scanner_location_type,
    scanner_location,
    scanner_unit,
    scanner_division,
    scanner_branch,
    scanner_comment,
    scanner_workbench,
} = scannerRefs;



function resetScannerForm() {

    if (submittingDevice.value) return;

    Object.keys(scannerRefs).forEach(key => {

        scannerRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}



async function createScanner() {
    if (submittingDevice.value) return;

    const scanner = {
        category: "Scanner",
        division_id: scanner_division.value,
        brand: scanner_brand.value,
        model: scanner_model.value,
        serial_number: scanner_serial_number.value,
        inventory_number: scanner_inventory_number.value,
        delivery_date: formatDate(scanner_delivery_date.value),
        deployment_date: formatDate(scanner_deployment_date.value),
        bos_date: formatDate(scanner_bos_date.value),
        supplier_name: scanner_supplier_name.value,
        device_cost: scanner_device_cost.value,
        mac_address: scanner_mac_address.value,
        ip_address: scanner_ip_address.value,
        connection_type_id: scanner_connection_type.value,
        status_id: scanner_status.value,

        parish_id: scanner_parish.value,
        ltype_id: scanner_location_type.value,
        location_id: scanner_location.value,
        unit_id: scanner_unit.value,
        division_id: scanner_division.value,
        branch_id: scanner_branch.value,
        comment: scanner_comment.value,
        workbench_id: scanner_workbench.value,
    }
    console.log("read values into scanner")

    for (const key in scanner) {
        if (scanner[key] === undefined || scanner[key] === "") {
            scanner[key] = null;
        }
    }

    if (scanner.delivery_date > scanner.deployment_date) {
        alert("Deployment Date must be earlier than Delivery Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE SCANNER
            const response = await axios.post(
                `${useBaseURLComposable()}add-scanner/`,
                scanner,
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
                    "The scanner was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the scanner again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add scanner"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}
</script>