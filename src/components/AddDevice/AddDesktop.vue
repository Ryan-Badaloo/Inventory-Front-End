<template>
<AddTemplate templateName="Desktop">
    <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="desktop_brand" labelFor="desktop_brand" fieldName="Brand: " v-model="desktop_brand" :required="true"/>

            <TextField id="desktop_model" labelFor="desktop_model" fieldName="Model: " v-model="desktop_model" :required="true"/>

            <TextField id="desktop_serial_number" labelFor="desktop_serial_number" fieldName="Serial Number: " v-model="desktop_serial_number" :required="true"/>

            <TextField id="desktop_inventory_number" labelFor="desktop_inventory_number" fieldName="Inventory Number: " v-model="desktop_inventory_number"/>

            <!-- delivery date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_delivery_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_delivery_date" fieldName="Delivery Date: "/>
            </div>

            <!-- deployment date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_deployment_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_deployment_date" fieldName="Deployment Date: "/>
            </div>

            <!-- BOS Date date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_bos_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_bos_date" fieldName="BOS Date: "/>
            </div>

            <TextField id="desktop_supplier_name" labelFor="desktop_supplier_name" fieldName="Supplier Name: " v-model="desktop_supplier_name"/>

            <TextField id="desktop_device_cost" labelFor="desktop_device_cost" fieldName="Device Cost: " v-model="desktop_device_cost"/>


            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_status" :class="[option_field_class]" class="bg-white" v-model.number="desktop_status" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="status in statuses" :key="status.status_id" :value=status.status_id class="text-black">{{ status.status_description }}</option>

                </select>
                <TextLabel labelFor="desktop_status" fieldName="System Status: " :required="true"/>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_hard_disk_capacity" :class="[option_field_class]" class="bg-white" v-model="desktop_hard_disk_capacity" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="hard_disk_capacity in hard_disk_capacities" :key="hard_disk_capacity.hard_disk_capacity_id" :value=hard_disk_capacity.hard_disk_capacity_id class="text-black">{{ hard_disk_capacity.hard_disk_capacity_description }}</option>
                </select>
                <TextLabel labelFor="desktop_hard_disk_capacity" fieldName="Hard Disk Capacity:" :required="true"/>
            </div>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_memory_capacity" :class="[option_field_class]" class="bg-white" v-model="desktop_memory_capacity" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="memory_capacity in memory_capacities" :key="memory_capacity.memory_capacity_id" :value=memory_capacity.memory_capacity_id class="text-black">{{ memory_capacity.memory_capacity_description }}</option>
                </select>
                <TextLabel labelFor="desktop_memory_capacity" fieldName="Memory Capacity:" :required="true"/>
            </div>

            <!-- warranty start date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_warranty_start_date" 
                    :enable-time-picker="false" 
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_warranty_start_date" fieldName="Warranty Start Date: "/>
            </div>

            <!-- warranty end date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_warranty_end_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_warranty_end_date" fieldName="Warranty End Date: "/>
            </div>

            <!-- returned date -->
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_returned_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_returned_date" fieldName="Returned Date: "/>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-x-6">
            <TextField id="desktop_mac_address" labelFor="desktop_mac_address" fieldName="Mac Address: " v-model="desktop_mac_address"/>
        </div>


        <div class="grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <VueDatePicker 
                    v-model="desktop_manufactured_date" 
                    :enable-time-picker="false" 
                    :input-class-name="'p-0 bg-green-500'"
                    placeholder="Enter in the format MM/DD/YYY"
                    text-input 
                    :class="[date_field_class]">
                </VueDatePicker>
                <TextLabel labelFor="desktop_manufactured_date" fieldName="Manufactured Date: "/>
            </div>

            <TextField id="desktop_memory_type" labelFor="desktop_memory_type" fieldName="Memory Type: " v-model="desktop_memory_type"/>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_operating_system" :class="[option_field_class]" class="bg-white" v-model="desktop_operating_system" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="operating_system in operating_systems" :key="operating_system.operating_system_id" :value=operating_system.operating_system_id class="text-black">{{ operating_system.operating_system_description }}</option>
                </select>
                <TextLabel labelFor="desktop_operating_system" fieldName="Operating System:" :required="true"/>
            </div>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_cpu_type" :class="[option_field_class]" class="bg-white" v-model="desktop_cpu_type" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="cpu_type in cpu_types" :key="cpu_type.cpu_type_id" :value=cpu_type.cpu_type_id class="text-black">{{ cpu_type.cpu_type_description }}</option>
                </select>
                <TextLabel labelFor="desktop_cpu_type" fieldName="CPU Type:" :required="true"/>
            </div>

            <TextField id="desktop_processor_speed" labelFor="desktop_processor_speed" fieldName="Processor Speed: " v-model="desktop_processor_speed"/>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_processor_type" :class="[option_field_class]" class="bg-white" v-model="desktop_processor_type" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="processor_type in processor_types" :key="processor_type.processor_type_id" :value=processor_type.processor_type_id class="text-black">{{ processor_type.processor_type_description }}</option>
                </select>
                <TextLabel labelFor="desktop_processor_type" fieldName="Processor Type:" :required="true"/>
            </div>

            <TextField id="desktop_computer_name" labelFor="desktop_computer_name" fieldName="Computer Name: " v-model="desktop_computer_name"/>

            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_microsoft_office_version" :class="[option_field_class]" class="bg-white" v-model="desktop_microsoft_office_version" :required="true">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="microsoft_office_version in microsoft_office_versions" :key="microsoft_office_version.microsoft_office_version_id" :value=microsoft_office_version.microsoft_office_version_id class="text-black">{{ microsoft_office_version.microsoft_office_version_description }}</option>
                </select>
                <TextLabel labelFor="desktop_microsoft_office_version" fieldName="MS Office Version:" :required="true"/>
            </div>

            <TextField id="desktop_antivirus" labelFor="desktop_antivirus" fieldName="Antivirus: " v-model="desktop_antivirus"/>

        </div>


        <div class="grid grid-cols-2 gap-x-6">
            <div class="flex flex-row-reverse mb-6 group">
                <select id="desktop_form_factor" :class="[option_field_class]" class="bg-white" v-model.number="desktop_form_factor">
                    <option :value=null selected class="text-blue-100"></option>
                    <option v-for="form_factor in form_factors" :key="form_factor.form_factor_id" :value=form_factor.form_factor_id class="text-black">{{ form_factor.form_factor_description }}</option>
                </select>
                <TextLabel labelFor="desktop_form_factor" fieldName="Device Form Factor" />
            </div>
        </div>


        <LocationOptions
            prefix="desktop"
            v-model:parish="desktop_parish"
            v-model:location-type="desktop_location_type"
            v-model:location="desktop_location"
            v-model:unit="desktop_unit"
            v-model:division="desktop_division"
            v-model:branch="desktop_branch"
        />

        <CommentField id="desktop_comment" labelFor="desktop_comment" fieldName="Comment: " v-model="desktop_comment"/>
        
        <DeviceAttachments
            prefix="desktop"
            v-model="selectedFiles"
            :disabled="submittingDevice"
        />


        <!-- WORKBENCH CONFIGURATION -->

        <div class="mt-6 space-y-4 rounded-lg border border-slate-300 p-5">

            <h2 class="text-lg font-semibold text-slate-800">
                Workbench Configuration
            </h2>


            <!-- ENABLE WORKBENCH MODE -->

            <label class="flex items-center gap-3 cursor-pointer">

                <input
                    type="checkbox"
                    v-model="createWorkbench"
                    :disabled="submittingDevice"
                    class="size-5 accent-blue-600"
                />

                <span class="font-medium">
                    Create as Workbench
                </span>

            </label>


            <!-- PERIPHERAL SELECTION -->

            <div v-if="createWorkbench" class="space-y-5">

                <h3 class="font-semibold text-slate-600">
                    Select Additional Devices
                </h3>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

                    <label class="flex items-center gap-2 cursor-pointer">

                        <input
                            type="checkbox"
                            v-model="includeMouse"
                            :disabled="submittingDevice"
                            class="size-5 accent-blue-600"
                        />

                        Mouse

                    </label>


                    <label class="flex items-center gap-2 cursor-pointer">

                        <input
                            type="checkbox"
                            v-model="includeKeyboard"
                            :disabled="submittingDevice"
                            class="size-5 accent-blue-600"
                        />

                        Keyboard

                    </label>


                    <label class="flex items-center gap-2 cursor-pointer">

                        <input
                            type="checkbox"
                            v-model="includeMonitor"
                            :disabled="submittingDevice"
                            class="size-5 accent-blue-600"
                        />

                        Monitor

                    </label>


                    <label class="flex items-center gap-2 cursor-pointer">

                        <input
                            type="checkbox"
                            v-model="includeUPS"
                            :disabled="submittingDevice"
                            class="size-5 accent-blue-600"
                        />

                        UPS

                    </label>

                </div>

            </div>

        </div>


        <!-- OPTIONAL PERIPHERAL COMPONENTS -->

        <div v-if="createWorkbench" class="space-y-6">

            <AddMouse
                v-if="includeMouse"
                ref="mouseComponent"
                :workbench-mode="true"
            />

            <AddKeyboard
                v-if="includeKeyboard"
                ref="keyboardComponent"
                :workbench-mode="true"
            />

            <AddMonitor
                v-if="includeMonitor"
                ref="monitorComponent"
                :workbench-mode="true"
            />

            <AddUPS
                v-if="includeUPS"
                ref="upsComponent"
                :workbench-mode="true"
            />

        </div>


        <!-- SUBMISSION BUTTONS -->

        <div class="flex justify-around">

            <AddItemButton
                :buttonName="
                    submittingDevice
                        ? 'Submitting...'
                        : createWorkbench
                            ? 'Add Workbench'
                            : 'Add Desktop'
                "
                :disabled="submittingDevice"
            />


            <button
                @click="
                    createWorkbench
                        ? resetWorkbenchForm()
                        : resetDesktopForm()
                "
                type="button"
                :disabled="submittingDevice"
                class="content-center w-1/5 cursor-pointer py-2 px-4
                    bg-blue-500 hover:bg-blue-700 text-white
                    font-semibold rounded-md shadow
                    disabled:opacity-50 disabled:cursor-not-allowed"
            >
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

import { getProcessorTypes, getMicrosoftOfficeVersions, getHardDiskCapacities, getMemoryCapacities, getOperatingSystems, getWorkbenches, getStatuses, getCPUTypes, getFormFactors, getDivisions, option_field_class, date_field_class, getLocations, getParishes, getLocationTypes, getParishLocations, getParishDivisions, getLocationParishes, getLocationDivisions, getDivisionBranches, getBranches } from '@/utils/descriptions';

import AddItemButton from '@/components/AddItemButton.vue';
import TextField from '@/components/Fields/TextField.vue';
import TextLabel from '@/components/Fields/TextLabel.vue';
import AddTemplate from '../SectionTemplate.vue';
import LocationOptions from './LocationOptions.vue';
import CommentField from '../Fields/CommentField.vue';

import AddMouse from './AddMouse.vue';
import AddKeyboard from './AddKeyboard.vue';
import AddMonitor from './AddMonitor.vue';
import AddUPS from './AddUPS.vue';

import DeviceAttachments from './DeviceAttachments.vue';

import { uploadDeviceFiles } from '@/utils/deviceFiles';

import { useRouter } from 'vue-router';

const router = useRouter();

// WORKBENCH CONSTANTS
const createWorkbench = ref(false);

const includeMouse = ref(false);
const includeKeyboard = ref(false);
const includeMonitor = ref(false);
const includeUPS = ref(false);

const mouseComponent = ref(null);
const keyboardComponent = ref(null);
const monitorComponent = ref(null);
const upsComponent = ref(null);


const processor_types = ref([])
const microsoft_office_versions = ref([])
const hard_disk_capacities = ref([])
const memory_capacities = ref([])
const operating_systems = ref([])
const workbenches = ref([])
const branches = ref([])
const statuses = ref([])
const cpu_types = ref([])
const form_factors = ref([])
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

    cpu_types.value = await getCPUTypes();

    form_factors.value = await getFormFactors();

    operating_systems.value = await getOperatingSystems();

    memory_capacities.value = await getMemoryCapacities();

    hard_disk_capacities.value = await getHardDiskCapacities();

    microsoft_office_versions.value = await getMicrosoftOfficeVersions();

    processor_types.value = await getProcessorTypes();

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
  "hard_disk_capacity", "memory_capacity", "warranty_start_date",
  "warranty_end_date", "returned_date", "mac_address", "manufactured_date", "memory_type",
  "operating_system", "cpu_type", "processor_speed",
  "processor_type", "computer_name", "microsoft_office_version",
  "antivirus", "form_factor", "parish", "location_type",
  "location", "unit", "division", "branch", "comment", "workbench"
];

const desktopRefs = {};

fieldNames.forEach(name => {
    const key = `desktop_${name}`;
    const saved = localStorage.getItem(`${key}_val`);
    /* desktopRefs[key] = ref(saved || null); */
    desktopRefs[key] = ref(saved === null || saved === "" || saved === "null" ? null : saved);

    watch(desktopRefs[key], val => {
        localStorage.setItem(`${key}_val`, val == null ? "" : String(val));
    });
});

const {
  desktop_brand,
  desktop_model,
  desktop_serial_number,
  desktop_inventory_number,
  desktop_delivery_date,
  desktop_deployment_date,
  desktop_bos_date,
  desktop_supplier_name,
  desktop_device_cost,
  desktop_status,
  desktop_hard_disk_capacity,
  desktop_memory_capacity,
  desktop_warranty_start_date,
  desktop_warranty_end_date,
  desktop_returned_date,
  desktop_mac_address,
  desktop_manufactured_date,
  desktop_memory_type,
  desktop_operating_system,
  desktop_cpu_type,
  desktop_processor_speed,
  desktop_processor_type,
  desktop_computer_name,
  desktop_microsoft_office_version,
  desktop_antivirus,
  desktop_form_factor,
  
  desktop_parish,
  desktop_location_type,
  desktop_location,
  desktop_unit,
  desktop_division,
  desktop_branch,
  desktop_comment,
  desktop_workbench,
} = desktopRefs;



function resetDesktopForm(force = false) {

    if (submittingDevice.value && !force) return;


    Object.keys(desktopRefs).forEach(key => {

        desktopRefs[key].value = null;

        localStorage.removeItem(`${key}_val`);

    });


    selectedFiles.value = [];

}

function resetWorkbenchForm(force = false) {

    if (submittingDevice.value && !force) return;


    // Reset desktop information

    resetDesktopForm(force);


    // Reset peripheral information

    mouseComponent.value?.resetForm();

    keyboardComponent.value?.resetForm();

    monitorComponent.value?.resetForm();

    upsComponent.value?.resetForm();


    // Reset peripheral selections

    includeMouse.value = false;

    includeKeyboard.value = false;

    includeMonitor.value = false;

    includeUPS.value = false;


    // Disable workbench mode

    createWorkbench.value = false;

}

function formatDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date) ? null : date.toISOString().split('T')[0];
}

function getDesktopData() {

    const desktop = {
        category: "Desktop",

        brand: desktop_brand.value,
        model: desktop_model.value,
        serial_number: desktop_serial_number.value,
        inventory_number: desktop_inventory_number.value,

        delivery_date: formatDate(desktop_delivery_date.value),
        deployment_date: formatDate(desktop_deployment_date.value),
        bos_date: formatDate(desktop_bos_date.value),

        supplier_name: desktop_supplier_name.value,
        device_cost: desktop_device_cost.value,

        status_id: desktop_status.value,

        hard_disk_capacity_id: desktop_hard_disk_capacity.value,
        memory_capacity_id: desktop_memory_capacity.value,
        warranty_start_date: desktop_warranty_start_date.value,
        warranty_end_date: desktop_warranty_end_date.value,
        mac_address: desktop_mac_address.value,
        manufactured_date: desktop_manufactured_date.value,
        memory_type: desktop_memory_type.value,
        operating_system_id: desktop_operating_system.value,
        cpu_type_id: desktop_cpu_type.value,
        processor_speed:desktop_processor_speed.value,
        processor_type_id: desktop_processor_type.value,
        computer_name:desktop_computer_name.value,
        microsoft_office_version_id: desktop_microsoft_office_version.value,
        antivirus:desktop_antivirus.value,
        form_factor_id: desktop_form_factor.value,

        parish_id: desktop_parish.value,
        ltype_id: desktop_location_type.value,
        location_id: desktop_location.value,
        unit_id: desktop_unit.value,
        division_id: desktop_division.value,
        branch_id: desktop_branch.value,

        comment: desktop_comment.value,
        workbench_id: desktop_workbench.value
    };

    for (const key in desktop) {

        if (
            desktop[key] === undefined ||
            desktop[key] === ""
        ) {
            desktop[key] = null;
        }

    }

    return desktop;
}

async function handleSubmit() {

    if (submittingDevice.value) return;

    if (createWorkbench.value) {

        await addWorkbench();

    } else {

        await addDesktop();

    }

}

async function addDesktop() {
    console.log("Started the function")
    if (submittingDevice.value) return;

    const desktop = getDesktopData();
    

    if (desktop.delivery_date > desktop.deployment_date) {
        alert("Delivery Date must be earlier than Deployment Date")
    } else if (desktop.return_date > desktop.bos_date) {
        alert("Return Date must be earlier than BOS Date")
    } else if (desktop.delivery_date > desktop.return_date) {
        alert("Delivery Date must be earlier than Return Date")
    } else if (desktop.warranty_start_date > desktop.warranty_end_date) {
        alert("Warranty Start Date must be earlier than Warranty End Date")
    } else {

        submittingDevice.value = true;

        let createdDeviceId = null;

        try {

            const token = localStorage.getItem('token');

            // STEP 1: CREATE THE DESKTOP
            const response = await axios.post(
                `${useBaseURLComposable()}add-desktop/`,
                desktop,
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
                    "The desktop was added successfully, " +
                    "but the attachments could not be uploaded. " +
                    "Do not add the desktop again."
                );

            } else {

                alert(
                    errorData?.message ||
                    (typeof errorData === 'string' ? errorData : null) ||
                    "Failed to add Desktop"
                );

            }

        } finally {

            submittingDevice.value = false;

        }

    }
    
}

function getWorkbenchDevices() {

    // Retrieve desktop information

    const desktop = getDesktopData();


    // Location information shared by all devices

    const sharedLocation = {

        parish_id: desktop.parish_id,

        ltype_id: desktop.ltype_id,

        location_id: desktop.location_id,

        unit_id: desktop.unit_id,

        division_id: desktop.division_id,

        branch_id: desktop.branch_id

    };


    // The desktop is always included

    const devices = [

        {
            data: desktop,

            files: [...selectedFiles.value]
        }

    ];


    // Optional peripheral components

    const peripherals = [

        {
            included: includeMouse.value,
            component: mouseComponent.value
        },

        {
            included: includeKeyboard.value,
            component: keyboardComponent.value
        },

        {
            included: includeMonitor.value,
            component: monitorComponent.value
        },

        {
            included: includeUPS.value,
            component: upsComponent.value
        }

    ];


    // Retrieve information from selected peripherals

    for (const peripheral of peripherals) {

        if (!peripheral.included) continue;

        if (!peripheral.component) {

            throw new Error(
                "A selected device form is unavailable."
            );

        }

        const deviceData =
            peripheral.component.getDeviceData();

        devices.push({

            data: {

                ...deviceData,

                ...sharedLocation

            },

            files: peripheral.component.getFiles()

        });

    }


    // The backend generates the workbench ID and audit information

    for (const device of devices) {

        delete device.data.workbench_id;

        delete device.data.added_by;

    }


    return devices;
}

function validateWorkbenchDevices(devices) {

    const serialNumbers = new Set();

    for (const device of devices) {

        const data = device.data;

        const category = data.category;


        // Validate required identification fields

        if (
            !data.brand?.trim() ||
            !data.model?.trim() ||
            !data.serial_number?.trim()
        ) {

            throw new Error(
                `Please complete the required ${category} information.`
            );

        }


        // Validate status

        if (
            data.status_id === null ||
            data.status_id === undefined ||
            data.status_id === ""
        ) {

            throw new Error(
                `Please select a status for the ${category}.`
            );

        }


        // Validate delivery and deployment dates

        if (
            data.delivery_date &&
            data.deployment_date &&
            data.delivery_date > data.deployment_date
        ) {

            throw new Error(
                `${category}: Deployment date cannot be before delivery date.`
            );

        }


        // Validate warranty dates

        if (
            data.warranty_start_date &&
            data.warranty_end_date &&
            data.warranty_start_date > data.warranty_end_date
        ) {

            throw new Error(
                `${category}: Warranty end date cannot be before warranty start date.`
            );

        }


        // Prevent duplicate serial numbers within the workbench

        const serialNumber = data.serial_number.trim();

        if (serialNumbers.has(serialNumber)) {

            throw new Error(
                `Duplicate serial number: ${serialNumber}`
            );

        }

        data.serial_number = serialNumber;

        serialNumbers.add(serialNumber);

    }

}

async function addWorkbench() {

    if (submittingDevice.value) return;

    submittingDevice.value = true;

    let workbenchCreated = false;

    try {

        // STEP 1: Retrieve all selected devices

        const devices = getWorkbenchDevices();


        // STEP 2: Validate all devices

        validateWorkbenchDevices(devices);


        // STEP 3: Retrieve authentication token

        const token = localStorage.getItem('token');


        // STEP 4: Construct the request payload

        const payload = {

            devices: devices.map(device => device.data)

        };

        console.log("Workbench Payload:", payload);


        // STEP 5: Submit the workbench

        const response = await axios.post(

            `${useBaseURLComposable()}add-workbench-with-devices/`,

            payload,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );


        workbenchCreated = true;

        const workbench_id = response.data.workbench_id;

        const createdDevices = response.data.devices;


        console.log("Workbench ID:", workbench_id);

        console.log("Created Devices:", createdDevices);


        // STEP 6: Upload attachments

        const failedUploads = [];

        for (const device of devices) {

            if (device.files.length === 0) continue;


            const createdDevice = createdDevices.find(item =>

                item.category === device.data.category

            );


            try {

                if (!createdDevice) {

                    throw new Error(
                        "Could not identify the created device."
                    );

                }


                await uploadDeviceFiles(

                    createdDevice.devices_id,

                    device.files

                );


            } catch (error) {

                console.error(
                    `Attachment upload failed for ${device.data.category}:`,
                    error
                );

                failedUploads.push(device.data.category);

            }

        }


        // STEP 7: Display the result

        if (failedUploads.length > 0) {

            alert(
                `Workbench #${workbench_id} was created successfully, ` +
                `but attachments failed for: ${failedUploads.join(", ")}. ` +
                `Do not create the workbench again.`
            );

        } else {

            alert(
                `Workbench #${workbench_id} created successfully.`
            );

        }


        // STEP 8: Reset the form

        resetWorkbenchForm(true);


    } catch (error) {

        console.error(
            "Error creating workbench:",
            error.response?.data || error.message
        );


        if (workbenchCreated) {

            alert(
                "The workbench was created, but a subsequent " +
                "operation failed. Do not create it again."
            );

            return;

        }


        if (error.response?.status === 401) {

            alert("Please Log In Again");

            router.push({
                name: 'UserLogin'
            });

            return;

        }


        const detail = error.response?.data?.detail;

        alert(

            detail?.message ||

            (
                typeof detail === "string"
                    ? detail
                    : null
            ) ||

            error.message ||

            "Failed to create workbench."

        );


    } finally {

        submittingDevice.value = false;

    }

}

</script>