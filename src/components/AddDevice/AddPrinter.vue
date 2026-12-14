<template>
<AddTemplate templateName="Printer">
    <form @submit.prevent="addPrinter()" class="space-y-4">
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="printer_brand" labelFor="printer_brand" fieldName="Brand: " v-model="printer_brand" :required="true"/>

            <TextField id="printer_model" labelFor="printer_model" fieldName="Model: " v-model="printer_model" :required="true"/>

            <TextField id="printer_serial_number" labelFor="printer_serial_number" fieldName="Serial Number: " v-model="printer_serial_number" :required="true"/>

            <TextField id="printer_inventory_number" labelFor="printer_inventory_number" fieldName="Inventory Number: " v-model="printer_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="printer_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="printer_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="printer_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="printer_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="printer_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="printer_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="printer_supplier_name" labelFor="printer_supplier_name" fieldName="Supplier Name: " v-model="printer_supplier_name"/>

            <TextField id="printer_device_cost" labelFor="printer_device_cost" fieldName="Device Cost: " v-model="printer_device_cost"/>

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="printer_file_input" type="file" multiple>
                <TextLabel labelFor="printer_file_input" fieldName="Upload File: "/>
            </div> -->

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="printer_file_input" type="file" multiple>
                <TextLabel labelFor="printer_file_input" fieldName="Upload File: "/>
            </div> -->

            <div class="flex flex-row-reverse mb-6 group">
                <select id="printer_status" :class="[option_field_class]" class="bg-white" v-model.number="printer_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>
                </select>
                <TextLabel labelFor="printer_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">
            <!-- returned date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="printer_returned_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="printer_returned_date" fieldName="Returned Date: "/>
            </div>

            <div class="grid grid-cols-2 gap-x-6">
                
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">

            <div class="flex flex-row-reverse mb-6 group">
                <select id="printer_features" :class="[option_field_class]" v-model.number="printer_features">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="feature in features" :key="feature.feature_id" :value=feature.feature_id class="text-black">{{ feature.feature_description }}</option>

                </select>
                <TextLabel labelFor="printer_features" fieldName="Features: "/>
            </div>

            <TextField id="printer_ip_address" labelFor="printer_ip_address" fieldName="IP Address: " v-model="printer_ip_address"/>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="printer_connection_type" :class="[option_field_class]" v-model.number="printer_connection_type" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="ctype in connection_types" :key="ctype.ctype_id" :value=ctype.ctype_id class="text-black">{{ ctype.ctype_description }}</option>

                </select>
                <TextLabel labelFor="printer_connection_type" fieldName="Connection Type: " :required="true"/>
            </div>

            <TextField id="printer_mac_address" labelFor="printer_mac_address" fieldName="Mac Address: " v-model="printer_mac_address"/>

        </div>

        <LocationOptions
            prefix="printer"
            v-model:parish="printer_parish"
            v-model:location-type="printer_location_type"
            v-model:location="printer_location"
            v-model:unit="printer_unit"
            v-model:division="printer_division"
            v-model:branch="printer_branch"
        />

        <CommentField id="printer_comment" labelFor="printer_comment" fieldName="Comment: " v-model="printer_comment"/>
        
        <DeviceAttachments
            prefix="printer"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="printer_workbench" :class="[option_field_class]" class="bg-white" v-model.number="printer_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="printer_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetPrinterForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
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

import { getWorkbenches, getStatuses, getConnectionTypes, getPrinterFeatures, getDivisions, option_field_class, date_field_class, getLocations, getParishes, getLocationTypes, getParishLocations, getParishDivisions, getLocationParishes, getLocationDivisions, getBranches, getDivisionBranches } from '@/utils/descriptions';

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
const statuses = ref([]);
const connection_types = ref([]);
const features = ref([]);
const divisions = ref([]);
const locations = ref([]);
const parishes = ref([]);
const locationTypes = ref([]);
const selectedFiles = ref([]);

const submittingDevice = ref(false);

onMounted(async () => {
  try {
    workbenches.value = await getWorkbenches();

    statuses.value = await getStatuses();

    connection_types.value = await getConnectionTypes();

    features.value = await getPrinterFeatures()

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
  "returned_date", "mac_address",
  "features", "ip_address", "connection_type",
  "parish", "location_type", "location", "unit",
  "division", "branch", "comment", "workbench"
];

const printerRefs = {};

fieldNames.forEach(name => {
    const key = `printer_${name}`;
    const saved = localStorage.getItem(`${key}_val`);
    /* printerRefs[key] = ref(saved || null); */
    printerRefs[key] = ref(saved === null || saved === "" || saved === "null" ? null : saved);

    watch(printerRefs[key], val => {
        localStorage.setItem(`${key}_val`, val == null ? "" : String(val));
    });
});

const {
    printer_brand,
    printer_model,
    printer_serial_number,
    printer_inventory_number,
    printer_delivery_date,
    printer_deployment_date,
    printer_bos_date,
    printer_supplier_name,
    printer_device_cost,
    printer_status,
    printer_returned_date,
    printer_mac_address,
    printer_features,
    printer_ip_address,
    printer_connection_type,
    printer_parish,
    printer_location_type,
    printer_location,
    printer_unit,
    printer_division,
    printer_branch,
    printer_comment,
    printer_workbench,
} = printerRefs;



function resetPrinterForm() {

    if (submittingDevice.value) return;

    Object.keys(printerRefs).forEach(key => {

        printerRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}


async function addPrinter() {
    if (submittingDevice.value) return;
    const printer = {
        category: "Printer",
        division_id: printer_division.value,
        brand: printer_brand.value,
        model: printer_model.value,
        serial_number: printer_serial_number.value,
        inventory_number: printer_inventory_number.value,
        delivery_date: formatDate(printer_delivery_date.value),
        deployment_date: formatDate(printer_deployment_date.value),
        bos_date: formatDate(printer_bos_date.value),
        supplier_name: printer_supplier_name.value,
        device_cost: Number(printer_device_cost.value),
        status_id: printer_status.value,

        return_date: formatDate(printer_returned_date.value),
        mac_address: printer_mac_address.value,
        ip_address: printer_ip_address.value,
        feature_id: printer_features.value,
        connection_type_id: printer_connection_type.value,

        parish_id: printer_parish.value,
        ltype_id: printer_location_type.value,
        location_id: printer_location.value,
        unit_id: printer_unit.value,
        division_id: printer_division.value,
        branch_id: printer_branch.value,
        comment: printer_comment.value,
        workbench_id: printer_workbench.value,
    }

    if (printer.delivery_date > printer.deployment_date) {
        alert("Deployment Date must be earlier than Delivery Date")
    } else if (printer.return_date > printer.bos_date) {
        alert("Return Date must be earlier than BOS Date")
    } else if (printer.delivery_date > printer.return_date) {
        alert("Delivery Date must be earlier than Return Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE PRINTER
            const response = await axios.post(
                `${useBaseURLComposable()}add-printer/`,
                printer,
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
                    "The printer was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the printer again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add printer"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}



</script>