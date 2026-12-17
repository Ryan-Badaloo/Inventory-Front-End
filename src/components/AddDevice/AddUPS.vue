<template>
<AddTemplate templateName="UPS">
    <component
        :is="workbenchMode ? 'div' : 'form'"
        @submit.prevent="addUPS()"
        class="space-y-4"
    >

        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="ups_brand" labelFor="ups_brand" fieldName="Brand: " v-model="ups_brand" :required="true"/>

            <TextField id="ups_model" labelFor="ups_model" fieldName="Model: " v-model="ups_model" :required="true"/>

            <TextField id="ups_serial_number" labelFor="ups_serial_number" fieldName="Serial Number: " v-model="ups_serial_number" :required="true"/>

            <TextField id="ups_inventory_number" labelFor="ups_inventory_number" fieldName="Inventory Number: " v-model="ups_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="ups_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="ups_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="ups_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="ups_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="ups_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="ups_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="ups_supplier_name" labelFor="ups_supplier_name" fieldName="Supplier Name: " v-model="ups_supplier_name"/>

            <TextField id="ups_device_cost" labelFor="ups_device_cost" fieldName="Device Cost: " v-model="ups_device_cost"/>

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="ups_file_input" type="file" multiple>
                <TextLabel labelFor="ups_file_input" fieldName="Upload File: "/>
            </div> -->

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="ups_file_input" type="file" multiple>
                <TextLabel labelFor="ups_file_input" fieldName="Upload File: "/>
            </div> -->

            <div class="flex flex-row-reverse mb-6 group">
                <select id="ups_status" :class="[option_field_class]" class="bg-white" v-model.number="ups_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>
                </select>
                <TextLabel labelFor="ups_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <div class="mt-8 grid grid-cols-2 gap-x-6">
            <TextField id="ups_number_outlets" labelFor="ups_number_outlets" fieldName="Number Of Outlets: " v-model="ups_number_outlets" :required="true"/>

            <!-- returned date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="ups_returned_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="ups_returned_date" fieldName="Returned Date: "/>
            </div>
        </div>

        <LocationOptions
            v-if="!workbenchMode"
            prefix="ups"
            v-model:parish="ups_parish"
            v-model:location-type="ups_location_type"
            v-model:location="ups_location"
            v-model:unit="ups_unit"
            v-model:division="ups_division"
            v-model:branch="ups_branch"
        />

        <CommentField id="ups_comment" labelFor="ups_comment" fieldName="Comment: " v-model="ups_comment"/>
        
        <DeviceAttachments
            prefix="ups"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="ups_workbench" :class="[option_field_class]" class="bg-white" v-model.number="ups_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="ups_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div v-if="!workbenchMode" class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetUPSForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
                Refresh
            </button>
        </div>
    </component>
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

const props = defineProps({
    workbenchMode: {
        type: Boolean,
        default: false
    }
});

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
  "number_outlets", "returned_date",
  "parish", "location_type", "location", "unit",
  "division", "branch", "comment", "workbench"
];

const upsRefs = {};

fieldNames.forEach(name => {

    const key = `ups_${name}`;

    const saved = props.workbenchMode
        ? null
        : localStorage.getItem(`${key}_val`);

    upsRefs[key] = ref(
        saved === null ||
        saved === "" ||
        saved === "null"
            ? null
            : saved
    );

    if (!props.workbenchMode) {

        watch(upsRefs[key], val => {
            localStorage.setItem(
                `${key}_val`,
                val == null ? "" : String(val)
            );
        });

    }

});

const {
    ups_brand,
    ups_model, 
    ups_serial_number,
    ups_inventory_number,
    ups_delivery_date,
    ups_deployment_date,
    ups_bos_date,
    ups_supplier_name,
    ups_device_cost,
    ups_status,
    ups_number_outlets,
    ups_returned_date,
    ups_parish,
    ups_location_type,
    ups_location,
    ups_unit,
    ups_division,
    ups_branch,
    ups_comment,
    ups_workbench,
} = upsRefs;



function resetUPSForm() {

    if (submittingDevice.value) return;

    Object.keys(upsRefs).forEach(key => {

        upsRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}

function getUPSData() {

    const ups = {
        category: "UPS",

        brand: ups_brand.value,
        model: ups_model.value,
        serial_number: ups_serial_number.value,
        inventory_number: ups_inventory_number.value,

        delivery_date: formatDate(ups_delivery_date.value),
        deployment_date: formatDate(ups_deployment_date.value),
        bos_date: formatDate(ups_bos_date.value),

        supplier_name: ups_supplier_name.value,
        device_cost: ups_device_cost.value,

        status_id: ups_status.value,

        number_of_outlets: ups_number_outlets.value,

        parish_id: ups_parish.value,
        ltype_id: ups_location_type.value,
        location_id: ups_location.value,
        unit_id: ups_unit.value,
        division_id: ups_division.value,
        branch_id: ups_branch.value,

        comment: ups_comment.value,
        workbench_id: ups_workbench.value
    };

    for (const key in ups) {

        if (
            ups[key] === undefined ||
            ups[key] === ""
        ) {
            ups[key] = null;
        }

    }

    return ups;
}

async function addUPS() {
    if (submittingDevice.value) return;

    const ups = getUPSData();

    if (ups.delivery_date > ups.deployment_date) {
        alert("Deployment Date must be earlier than Delivery Date")
    } else if (ups.return_date > ups.bos_date) {
        alert("Return Date must be earlier than BOS Date")
    } else if (ups.delivery_date > ups.return_date) {
        alert("Delivery Date must be earlier than Return Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE UPS
            const response = await axios.post(
                `${useBaseURLComposable()}add-ups/`,
                ups,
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
                    "The ups was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the ups again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add ups"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}

defineExpose({
    getDeviceData: getUPSData,

    getFiles: () => [...selectedFiles.value],

    resetForm: resetUPSForm
});

</script>