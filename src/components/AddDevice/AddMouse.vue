<template>
<AddTemplate templateName="Mouse">
    <component
        :is="workbenchMode ? 'div' : 'form'"
        @submit.prevent="addMouse()"
        class="space-y-4"
    >
 
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="mouse_brand" labelFor="mouse_brand" fieldName="Brand: " v-model="mouse_brand" :required="true"/>

            <TextField id="mouse_model" labelFor="mouse_model" fieldName="Model: " v-model="mouse_model" :required="true"/>

            <TextField id="mouse_serial_number" labelFor="mouse_serial_number" fieldName="Serial Number: " v-model="mouse_serial_number" :required="true"/>

            <TextField id="mouse_inventory_number" labelFor="mouse_inventory_number" fieldName="Inventory Number: " v-model="mouse_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="mouse_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="mouse_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="mouse_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="mouse_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="mouse_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="mouse_bos_date" fieldName="BOS Date: "/>
            </div>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="mouse_status" :class="[option_field_class]" class="bg-white" v-model.number="mouse_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="mouse_status" fieldName="System Status: " :required="true"/>
            </div>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="mouse_connection_type" :class="[option_field_class]" class="bg-white" v-model.number="mouse_connection_type">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="ctype in connection_types" :key="ctype.ctype_id" :value=ctype.ctype_id class="text-black">{{ ctype.ctype_description }}</option>
                </select>
                <TextLabel labelFor="mouse_connection_type" fieldName="Connection Type: "/>
            </div>
        </div>

        <LocationOptions
            v-if="!workbenchMode"
            prefix="mouse"
            v-model:parish="mouse_parish"
            v-model:location-type="mouse_location_type"
            v-model:location="mouse_location"
            v-model:unit="mouse_unit"
            v-model:division="mouse_division"
            v-model:branch="mouse_branch"
        />

        
        <CommentField id="mouse_comment" labelFor="mouse_comment" fieldName="Comment: " v-model="mouse_comment"/>
        
        <DeviceAttachments
            prefix="mouse"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="mouse_workbench" :class="[option_field_class]" class="bg-white" v-model.number="mouse_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="mouse_workbench" fieldName="Workbench" />
            </div>
        </div> -->


        <div v-if="!workbenchMode" class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetMouseForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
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

const mouseRefs = {};

fieldNames.forEach(name => {

    const key = `mouse_${name}`;

    const saved = props.workbenchMode
        ? null
        : localStorage.getItem(`${key}_val`);

    mouseRefs[key] = ref(
        saved === null ||
        saved === "" ||
        saved === "null"
            ? null
            : saved
    );

    if (!props.workbenchMode) {

        watch(mouseRefs[key], val => {
            localStorage.setItem(
                `${key}_val`,
                val == null ? "" : String(val)
            );
        });

    }

});


const {
    mouse_brand,
    mouse_model,
    mouse_serial_number,
    mouse_inventory_number,
    mouse_delivery_date,
    mouse_deployment_date,
    mouse_bos_date,
    mouse_supplier_name,
    mouse_device_cost,
    mouse_status,
    mouse_connection_type,

    mouse_parish,
    mouse_location_type,
    mouse_location,
    mouse_unit,
    mouse_division,
    mouse_branch,
    mouse_comment,
    mouse_workbench,
} = mouseRefs;



function resetMouseForm() {

    if (submittingDevice.value) return;

    Object.keys(mouseRefs).forEach(key => {

        mouseRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}

function getMouseData() {

    const mouse = {
        category: "Mouse",

        brand: mouse_brand.value,
        model: mouse_model.value,
        serial_number: mouse_serial_number.value,
        inventory_number: mouse_inventory_number.value,

        delivery_date: formatDate(mouse_delivery_date.value),
        deployment_date: formatDate(mouse_deployment_date.value),
        bos_date: formatDate(mouse_bos_date.value),

        supplier_name: mouse_supplier_name.value,
        device_cost: mouse_device_cost.value,

        status_id: mouse_status.value,
        
        connection_type_id: mouse_connection_type.value,

        parish_id: mouse_parish.value,
        ltype_id: mouse_location_type.value,
        location_id: mouse_location.value,
        unit_id: mouse_unit.value,
        division_id: mouse_division.value,
        branch_id: mouse_branch.value,

        comment: mouse_comment.value,
        workbench_id: mouse_workbench.value
    };

    for (const key in mouse) {

        if (
            mouse[key] === undefined ||
            mouse[key] === ""
        ) {
            mouse[key] = null;
        }

    }

    return mouse;
}


async function addMouse() {
    if (submittingDevice.value) return;

    const mouse = getMouseData();


    if (mouse.delivery_date > mouse.deployment_date) {
        alert("Delivery Date must be earlier than Deployment Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE MOUSE
            const response = await axios.post(
                `${useBaseURLComposable()}add-mouse-keyboard/`,
                mouse,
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
                    "The mouse was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the mouse again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add mouse"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}


defineExpose({
    getDeviceData: getMouseData,

    getFiles: () => [...selectedFiles.value],

    resetForm: resetMouseForm
});

</script>>