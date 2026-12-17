<template>
<AddTemplate templateName="Monitor">
    <component
        :is="workbenchMode ? 'div' : 'form'"
        @submit.prevent="addMonitor()"
        class="space-y-4"
    >

        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="monitor_brand" labelFor="monitor_brand" fieldName="Brand: " v-model="monitor_brand" :required="true"/>

            <TextField id="monitor_model" labelFor="monitor_model" fieldName="Model: " v-model="monitor_model" :required="true"/>

            <TextField id="monitor_serial_number" labelFor="monitor_serial_number" fieldName="Serial Number: " v-model="monitor_serial_number" :required="true"/>

            <TextField id="monitor_inventory_number" labelFor="monitor_inventory_number" fieldName="Inventory Number: " v-model="monitor_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="monitor_supplier_name" labelFor="monitor_supplier_name" fieldName="Supplier Name: " v-model="monitor_supplier_name"/>

            <TextField id="monitor_device_cost" labelFor="monitor_device_cost" fieldName="Device Cost: " v-model="monitor_device_cost"/>

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="monitor_file_input" type="file" multiple>
                <TextLabel labelFor="monitor_file_input" fieldName="Upload File: "/>
            </div> -->

            <!-- pdf reader -->
            <!-- <div class="flex flex-row-reverse mb-6 group">
                <input class="basis-2/3 ml-4 block w-full rounded-md border border-gray-300 focus:outline-none focus:ring-0 shadow-sm peer" id="monitor_file_input" type="file" multiple>
                <TextLabel labelFor="monitor_file_input" fieldName="Upload File: "/>
            </div> -->

            <div class="flex flex-row-reverse mb-6 group">
                <select id="monitor_status" :class="[option_field_class]" class="bg-white" v-model.number="monitor_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="monitor_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">
            <!-- warranty start date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_warranty_start_date" 
                    :enable-time-picker="false" 
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_warranty_start_date" fieldName="Warranty Start Date: "/>
            </div>

            <!-- warranty end date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_warranty_end_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_warranty_end_date" fieldName="Warranty End Date: "/>
            </div>

            <!-- returned date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_returned_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_returned_date" fieldName="Returned Date: "/>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">
        </div>


        <div class="grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="monitor_manufactured_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="monitor_manufactured_date" fieldName="Manufactured Date: "/>
            </div>

            <TextField id="monitor_size" labelFor="monitor_size" fieldName="Monitor Size: " v-model="monitor_size" :required="true"/>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="monitor_type" :class="[option_field_class]" class="bg-white" v-model.number="monitor_type">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="monitor_type in monitor_types" :key="monitor_type.monitor_type_id" :value=monitor_type.monitor_type_id class="text-black">{{ monitor_type.monitor_type_description }}</option>

                </select>
                <TextLabel labelFor="monitor_type" fieldName="Monitor Type: "/>
            </div>

        </div>


        <LocationOptions
            v-if="!workbenchMode"
            prefix="monitor"
            v-model:parish="monitor_parish"
            v-model:location-type="monitor_location_type"
            v-model:location="monitor_location"
            v-model:unit="monitor_unit"
            v-model:division="monitor_division"
            v-model:branch="monitor_branch"
        />

        <CommentField id="monitor_comment" labelFor="monitor_comment" fieldName="Comment: " v-model="monitor_comment"/>
        
        <DeviceAttachments
            prefix="monitor"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />
        <!-- <div class="mt-8 grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="monitor_workbench" :class="[option_field_class]" class="bg-white" v-model.number="monitor_workbench">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="workbench in workbenches" :key="workbench.workbench_id" :value=workbench.workbench_id class="text-black">{{ workbench.workbench_name }}</option>
                </select>
                <TextLabel labelFor="monitor_workbench" fieldName="Workbench" />
            </div>
        </div> -->

        <div v-if="!workbenchMode" class="flex justify-around">
            <AddItemButton buttonName="Add Item"/>

            <button @click="resetMonitorForm()" type="button" class="content-center w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow focus:outline-none focus:ring-2">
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

import { getWorkbenches, getStatuses, getMonitorTypes, getDivisions, option_field_class, date_field_class, getLocations, getParishes, getLocationTypes, getParishLocations, getParishDivisions, getLocationParishes, getLocationDivisions, getBranches, getDivisionBranches } from '@/utils/descriptions';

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
const monitor_types = ref([])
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

    monitor_types.value = await getMonitorTypes();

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
  "warranty_start_date", "warranty_end_date", "returned_date",
  "manufactured_date", "size", "type",
  "parish", "location_type", "location", "unit", 
  "division", "branch", "physical_location", "comment", "workbench"
];

const monitorRefs = {};

fieldNames.forEach(name => {

    const key = `monitor_${name}`;

    const saved = props.workbenchMode
        ? null
        : localStorage.getItem(`${key}_val`);

    monitorRefs[key] = ref(
        saved === null ||
        saved === "" ||
        saved === "null"
            ? null
            : saved
    );

    if (!props.workbenchMode) {

        watch(monitorRefs[key], val => {
            localStorage.setItem(
                `${key}_val`,
                val == null ? "" : String(val)
            );
        });

    }

});

const {
    monitor_brand,
    monitor_model, 
    monitor_serial_number,
    monitor_inventory_number,
    monitor_delivery_date,
    monitor_deployment_date,
    monitor_bos_date,
    monitor_supplier_name,
    monitor_device_cost,
    monitor_status,
    monitor_warranty_start_date,
    monitor_warranty_end_date,
    monitor_returned_date,
    
    monitor_manufactured_date,
    monitor_size,
    monitor_type,

    monitor_parish,
    monitor_location_type,
    monitor_location,
    monitor_unit,
    monitor_division,
    monitor_branch,
    monitor_comment,
    monitor_workbench,
} = monitorRefs;



function resetMonitorForm() {

    if (submittingDevice.value) return;

    Object.keys(monitorRefs).forEach(key => {

        monitorRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });

    selectedFiles.value = [];

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}

function getMonitorData() {

    const monitor = {
        category: "Monitor",

        brand: monitor_brand.value,
        model: monitor_model.value,
        serial_number: monitor_serial_number.value,
        inventory_number: monitor_inventory_number.value,

        delivery_date: formatDate(monitor_delivery_date.value),
        deployment_date: formatDate(monitor_deployment_date.value),
        bos_date: formatDate(monitor_bos_date.value),

        supplier_name: monitor_supplier_name.value,
        device_cost: monitor_device_cost.value,

        status_id: monitor_status.value,

        warranty_start_date: monitor_warranty_start_date.value,
        warranty_end_date: monitor_warranty_end_date.value,
        manufactured_date: monitor_manufactured_date.value,
        monitor_size: monitor_size.value,
        monitor_type_id: monitor_type.value,

        parish_id: monitor_parish.value,
        ltype_id: monitor_location_type.value,
        location_id: monitor_location.value,
        unit_id: monitor_unit.value,
        division_id: monitor_division.value,
        branch_id: monitor_branch.value,

        comment: monitor_comment.value,
        workbench_id: monitor_workbench.value
    };

    for (const key in monitor) {

        if (
            monitor[key] === undefined ||
            monitor[key] === ""
        ) {
            monitor[key] = null;
        }

    }

    return monitor;
}

async function addMonitor() {
    if (submittingDevice.value) return;

    const monitor = getMonitorData();


    if (monitor.delivery_date > monitor.deployment_date) {
        alert("Delivery Date must be earlier than Deployment Date")
    } else if (monitor.return_date > monitor.bos_date) {
        alert("Return Date must be earlier than BOS Date")
    } else if (monitor.delivery_date > monitor.return_date) {
        alert("Delivery Date must be earlier than Return Date")
    } else if (monitor.warranty_start_date > monitor.warranty_end_date) {
        alert("Warranty Start Date must be earlier than Warranty End Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE MONITOR
            const response = await axios.post(
                `${useBaseURLComposable()}add-monitor/`,
                monitor,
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
                    "The monitor was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the monitor again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add monitor"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
}

defineExpose({
    getDeviceData: getMonitorData,

    getFiles: () => [...selectedFiles.value],

    resetForm: resetMonitorForm
});

</script>