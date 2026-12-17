<template>
<AddTemplate templateName="Keyboard">
    <component
        :is="workbenchMode ? 'div' : 'form'"
        @submit.prevent="addKeyboard()"
        class="space-y-4"
    >
 
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="keyboard_brand" labelFor="keyboard_brand" fieldName="Brand: " v-model="keyboard_brand" :required="true"/>

            <TextField id="keyboard_model" labelFor="keyboard_model" fieldName="Model: " v-model="keyboard_model" :required="true"/>

            <TextField id="keyboard_serial_number" labelFor="keyboard_serial_number" fieldName="Serial Number: " v-model="keyboard_serial_number" :required="true"/>

            <TextField id="keyboard_inventory_number" labelFor="keyboard_inventory_number" fieldName="Inventory Number: " v-model="keyboard_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="keyboard_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="keyboard_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="keyboard_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="keyboard_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="keyboard_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="keyboard_bos_date" fieldName="BOS Date: "/>
            </div>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="keyboard_status" :class="[option_field_class]" class="bg-white" v-model.number="keyboard_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="keyboard_status" fieldName="System Status: " :required="true"/>
            </div>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="keyboard_connection_type" :class="[option_field_class]" class="bg-white" v-model.number="keyboard_connection_type" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="ctype in connection_types" :key="ctype.ctype_id" :value=ctype.ctype_id class="text-black">{{ ctype.ctype_description }}</option>
                </select>
                <TextLabel labelFor="keyboard_connection_type" fieldName="Connection Type: " :required="true"/>
            </div>
        </div>

        <LocationOptions
            v-if="!workbenchMode"
            prefix="keyboard"
            v-model:parish="keyboard_parish"
            v-model:location-type="keyboard_location_type"
            v-model:location="keyboard_location"
            v-model:unit="keyboard_unit"
            v-model:division="keyboard_division"
            v-model:branch="keyboard_branch"
        />


        <CommentField id="keyboard_comment" labelFor="keyboard_comment" fieldName="Comment: " v-model="keyboard_comment"/>
        
        <DeviceAttachments
            prefix="keyboard"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="keyboard_workbench" :class="[option_field_class]" class="bg-white" v-model.number="keyboard_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="keyboard_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div v-if="!workbenchMode" class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetKeyboardForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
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

import { getWorkbenches, getStatuses, getConnectionTypes, getDivisions, option_field_class, date_field_class, getLocations, getParishes, getLocationTypes, getParishLocations, getParishDivisions, getLocationParishes, getLocationDivisions, getBranches, getDivisionBranches } from '@/utils/descriptions';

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
    console.error(err);
  }
});


const fieldNames = [
  "brand", "model", "serial_number", "inventory_number",
  "delivery_date", "deployment_date", "bos_date", "supplier_name", "device_cost", "status", "connection_type", "parish", "location_type",
  "location", "unit", "division", "branch", "comment", "workbench"
];

const keyboardRefs = {};

fieldNames.forEach(name => {

    const key = `keyboard_${name}`;

    const saved = props.workbenchMode
        ? null
        : localStorage.getItem(`${key}_val`);

    keyboardRefs[key] = ref(
        saved === null ||
        saved === "" ||
        saved === "null"
            ? null
            : saved
    );

    if (!props.workbenchMode) {

        watch(keyboardRefs[key], val => {
            localStorage.setItem(
                `${key}_val`,
                val == null ? "" : String(val)
            );
        });

    }

});


const {
    keyboard_brand,
    keyboard_model,
    keyboard_serial_number,
    keyboard_inventory_number,
    keyboard_delivery_date,
    keyboard_deployment_date,
    keyboard_bos_date,
    keyboard_supplier_name,
    keyboard_device_cost,
    keyboard_status,
    keyboard_connection_type,

    keyboard_parish,
    keyboard_location_type,
    keyboard_location,
    keyboard_unit,
    keyboard_division,
    keyboard_branch,
    keyboard_comment,
    keyboard_workbench,
} = keyboardRefs;



function resetKeyboardForm() {

    if (submittingDevice.value) return;

    Object.keys(keyboardRefs).forEach(key => {

        keyboardRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}

function getKeyboardData() {

    const keyboard = {
        category: "Keyboard",

        brand: keyboard_brand.value,
        model: keyboard_model.value,
        serial_number: keyboard_serial_number.value,
        inventory_number: keyboard_inventory_number.value,

        delivery_date: formatDate(keyboard_delivery_date.value),
        deployment_date: formatDate(keyboard_deployment_date.value),
        bos_date: formatDate(keyboard_bos_date.value),

        supplier_name: keyboard_supplier_name.value,
        device_cost: keyboard_device_cost.value,

        status_id: keyboard_status.value,
        connection_type_id: keyboard_connection_type.value,

        parish_id: keyboard_parish.value,
        ltype_id: keyboard_location_type.value,
        location_id: keyboard_location.value,
        unit_id: keyboard_unit.value,
        division_id: keyboard_division.value,
        branch_id: keyboard_branch.value,

        comment: keyboard_comment.value,
        workbench_id: keyboard_workbench.value
    };

    for (const key in keyboard) {

        if (
            keyboard[key] === undefined ||
            keyboard[key] === ""
        ) {
            keyboard[key] = null;
        }

    }

    return keyboard;
}


async function addKeyboard() {
    if (submittingDevice.value) return;

    const keyboard = getKeyboardData();


    if (keyboard.delivery_date > keyboard.deployment_date) {
        alert("Delivery Date must be earlier than Deployment Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE KEYBOARD
            const response = await axios.post(
                `${useBaseURLComposable()}add-mouse-keyboard/`,
                keyboard,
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
                    "The keyboard was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the keyboard again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add keyboard"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}

defineExpose({
    getDeviceData: getKeyboardData,

    getFiles: () => [...selectedFiles.value],

    resetForm: resetKeyboardForm
});

</script>