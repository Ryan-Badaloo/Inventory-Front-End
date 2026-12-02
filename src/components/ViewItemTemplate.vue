<template>
<div>
    <SectionTemplate :templateName="deviceData?.serial_number || 'View Item'">
        <!-- THIS IS THE DEVICE SECTION -->
        <div class="">
            <div v-if="deviceData" class="grid grid-cols-2 gap-x-6 gap-y-2">
                <div class="flex">
                    <h1 class="show_detail_head">Category: </h1>
                    <h1 class="show_detail_body">{{ deviceData.category ?? '' }}</h1>
                </div>

                <div class="flex">
                    <h1 class="show_detail_head">Brand:</h1>
                    <h1 class="show_detail_body">{{ deviceData.brand ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Model:</h1>
                    <h1 class="show_detail_body">{{ deviceData.model ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Serial Number:</h1>
                    <h1 class="show_detail_body">{{ deviceData.serial_number ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Inventory Number:</h1>
                    <h1 class="show_detail_body">{{ deviceData.inventory_number ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Delivery Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.delivery_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Deployment Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.deployment_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Status:</h1>
                    <h1 class="show_detail_body">{{ deviceData.status_description ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Parish:</h1>
                    <h1 class="show_detail_body">{{ deviceData.parish_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Location Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.ltype_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Location:</h1>
                    <h1 class="show_detail_body">{{ deviceData.location_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Division:</h1>
                    <h1 class="show_detail_body">{{ deviceData.division_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Branch:</h1>
                    <h1 class="show_detail_body">{{ deviceData.branch_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Client Name:</h1>
                    <h1 class="show_detail_body">{{ deviceData.client_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Added By:</h1>
                    <h1 class="show_detail_body">{{ deviceData.added_by ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Last Updated By:</h1>
                    <h1 class="show_detail_body">{{ deviceData.last_updated_by ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Repaired Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.repaired_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">BOS Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bos_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">BOS By:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bos_by ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Return Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.return_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Deployed By:</h1>
                    <h1 class="show_detail_body">{{ deviceData.deployed_by ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Supplier Name:</h1>
                    <h1 class="show_detail_body">{{ deviceData.supplier_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Device Cost:</h1>
                    <h1 class="show_detail_body">{{ deviceData.device_cost ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Workbench:</h1>
                    <h1 class="show_detail_body">{{ deviceData.workbench_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Verification:</h1>
                    <h1 class="show_detail_body">{{ deviceData.verification ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Verified By:</h1>
                    <h1 class="show_detail_body">{{ deviceData.verified_by ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Workbench:</h1>
                    <h1 class="show_detail_body">{{ deviceData.workbench_id ?? '' }}</h1>
                </div>
            </div>

        </div>

        <!-- THIS IS THE LAPTOP SECTION -->
        <div class="pt-2">
            <div v-if="deviceCategory === 'Laptop' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
                <div class="flex">
                    <h1 class="show_detail_head">CPU Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.cpu_type ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Hard Disk Capacity:</h1>
                    <h1 class="show_detail_body">{{ deviceData.hard_disk_capacity ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Memory Capacity:</h1>
                    <h1 class="show_detail_body">{{ deviceData.memory_capacity ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Processor Speed:</h1>
                    <h1 class="show_detail_body">{{ deviceData.processor_speed ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Processor Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.processor_type ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Computer Name:</h1>
                    <h1 class="show_detail_body">{{ deviceData.computer_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Mac Address:</h1>
                    <h1 class="show_detail_body">{{ deviceData.mac_address ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Operating System:</h1>
                    <h1 class="show_detail_body">{{ deviceData.operating_system ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Microsoft Office Version:</h1>
                    <h1 class="show_detail_body">{{ deviceData.microsoft_office_version ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Antivirus:</h1>
                    <h1 class="show_detail_body">{{ deviceData.antivirus ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Pdf:</h1>
                    <h1 class="show_detail_body">{{ deviceData.pdf_reader ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Warranty Start Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.warranty_start_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Warranty End Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.warranty_end_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Manufactured Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.manufactured_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Memory Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.memory_type }}</h1>
                </div>

            </div>

        </div>

        <!-- THIS IS THE DESKTOP SECTION -->
        <div v-if="deviceCategory === 'Desktop' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">CPU Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.cpu_type ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Hard Disk Capacity:</h1>
                <h1 class="show_detail_body">{{ deviceData.hard_disk_capacity ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Memory Capacity:</h1>
                <h1 class="show_detail_body">{{ deviceData.memory_capacity ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Processor Speed:</h1>
                <h1 class="show_detail_body">{{ deviceData.processor_speed ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Processor Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.processor_type ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Computer Name:</h1>
                <h1 class="show_detail_body">{{ deviceData.computer_name ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Mac Address:</h1>
                <h1 class="show_detail_body">{{ deviceData.mac_address ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Operating System:</h1>
                <h1 class="show_detail_body">{{ deviceData.operating_system ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Microsoft Office Version:</h1>
                <h1 class="show_detail_body">{{ deviceData.microsoft_office_version ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Antivirus:</h1>
                <h1 class="show_detail_body">{{ deviceData.antivirus ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Pdf:</h1>
                <h1 class="show_detail_body">{{ deviceData.pdf_reader ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Warranty Start Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_start_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Warranty End Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_end_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Manufactured Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.manufactured_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Memory Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.memory_type ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Form Factor:</h1>
                <h1 class="show_detail_body">{{ deviceData.form_factor ?? '' }}</h1>
            </div>

        </div>



        <!-- THIS IS THE SERVER SECTION -->
        <div class="pt-2">
            <div v-if="deviceCategory === 'Server' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
                <div class="flex">
                    <h1 class="show_detail_head">CPU Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.cpu_type ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Hard Disk Capacity:</h1>
                    <h1 class="show_detail_body">{{ deviceData.hard_disk_capacity ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Memory Capacity:</h1>
                    <h1 class="show_detail_body">{{ deviceData.memory_capacity ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Processor Speed:</h1>
                    <h1 class="show_detail_body">{{ deviceData.processor_speed ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Processor Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.processor_type ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Computer Name:</h1>
                    <h1 class="show_detail_body">{{ deviceData.computer_name ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Mac Address:</h1>
                    <h1 class="show_detail_body">{{ deviceData.mac_address ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Operating System:</h1>
                    <h1 class="show_detail_body">{{ deviceData.operating_system ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Microsoft Office Version:</h1>
                    <h1 class="show_detail_body">{{ deviceData.microsoft_office_version ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Antivirus:</h1>
                    <h1 class="show_detail_body">{{ deviceData.antivirus ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Pdf:</h1>
                    <h1 class="show_detail_body">{{ deviceData.pdf_reader ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Warranty Start Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.warranty_start_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Warranty End Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.warranty_end_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Manufactured Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.manufactured_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Memory Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.memory_type ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Form Factor:</h1>
                    <h1 class="show_detail_body">{{ deviceData.form_factor ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Raid Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.raid_type ?? '' }}</h1>
                </div>

            </div>

        </div>



        <!-- THIS IS THE TABLET SECTION -->
        <div v-if="deviceCategory === 'Tablet' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">IMEI Number:</h1>
                <h1 class="show_detail_body">{{ deviceData.imei_number ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Operating System:</h1>
                <h1 class="show_detail_body">{{ deviceData.operating_system ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Version:</h1>
                <h1 class="show_detail_body">{{ deviceData.version ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Hard Disk Capacity:</h1>
                <h1 class="show_detail_body">{{ deviceData.hard_disk_capacity ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Memory Capacity:</h1>
                <h1 class="show_detail_body">{{ deviceData.memory_capacity ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Warranty Start Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_start_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Warranty End Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_end_date ?? '' }}</h1>
            </div>
        </div>

        <div v-if="deviceCategory === 'Tablet' && deviceData && deviceData.bag_exists == true" class="mt-6">
            <div class="flex">
                <h1 class="text-3xl font-bold">Bag Information</h1>
            </div>
            <div class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
                <div class="flex">
                    <h1 class="show_detail_head">Brand:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_brand ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Model:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_model ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Ministry Number:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_ministry_number ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Delivery Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_delivery_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Assignment Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_assignment_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">BOS Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_bos_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Bag Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_type ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Bag Fabric Type:</h1>
                    <h1 class="show_detail_body">{{ deviceData.bag_fabric_type ?? '' }}</h1>
                </div>
            </div>
        </div>

        <div v-if="deviceCategory === 'Tablet' && deviceData  && deviceData.adapter_exists == true" class="mt-6">
            <h1 class="text-3xl font-bold">Adapter Information</h1>
            <div class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
                <div class="flex">
                    <h1 class="show_detail_head">Serial Number:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_serial_number ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Brand:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_brand ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Model:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_model ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Ministry Number:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_ministry_number ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Delivery Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_delivery_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">Assignment Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_assignment_date ?? '' }}</h1>
                </div>
                <div class="flex">
                    <h1 class="show_detail_head">BOS Date:</h1>
                    <h1 class="show_detail_body">{{ deviceData.adapter_bos_date ?? '' }}</h1>
                </div>
            </div>
        </div>



        <!-- THIS IS THE MOUSE KEYBOARD SECTION -->
        <div v-if="(deviceCategory === 'Mouse' || deviceCategory === 'Keyboard') && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Connection Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.connection_type ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE SCANNER SECTION -->
        <div v-if="deviceCategory === 'Scanner' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Connection Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.connection_type ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE SURGE PROTECTOR SECTION -->
        <div v-if="deviceCategory === 'Surge Protector' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Number Of Outlets:</h1>
                <h1 class="show_detail_body">{{ deviceData.number_of_outlets ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE UPS SECTION -->
            <div v-if="deviceCategory === 'UPS' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Number Of Outlets:</h1>
                <h1 class="show_detail_body">{{ deviceData.number_of_outlets ?? '' }}</h1>
            </div>
        </div>

        <!-- THIS IS THE SPEAKER SECTION -->
        <div v-if="deviceCategory === 'Speaker' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Number Of Speakers:</h1>
                <h1 class="show_detail_body">{{ deviceData.number_of_speakers ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Speaker Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.speaker_type ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE OTHER EQUIPMENT SECTION -->
        <div v-if="deviceCategory === 'Other Equipment' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Equipment type:</h1>
                <h1 class="show_detail_body">{{ deviceData.equipment_type ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE PRINTER SECTION -->
        <div v-if="deviceCategory === 'Printer' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">IP Address ID:</h1>
                <h1 class="show_detail_body">{{ deviceData.ip_address ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Feature ID:</h1>
                <h1 class="show_detail_body">{{ deviceData.feature ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Connection Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.connection_type ?? '' }}</h1>
            </div>
        </div>

        <!-- THIS IS THE CRAV SECTION -->
        <div v-if="deviceCategory === 'CRAV' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Name:</h1>
                <h1 class="show_detail_body">{{ deviceData.name ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">IP Address ID:</h1>
                <h1 class="show_detail_body">{{ deviceData.ip_address ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Mac Address:</h1>
                <h1 class="show_detail_body">{{ deviceData.mac_address ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Meeting Room:</h1>
                <h1 class="show_detail_body">{{ deviceData.meeting_room ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Equipment Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.equipment_type ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE NETWORK SWITCH SECTION -->
        <div v-if="deviceCategory === 'Network Switch' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Warranty Start Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_start_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Warranty End Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_end_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Mac Address:</h1>
                <h1 class="show_detail_body">{{ deviceData.mac_address ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Device Size:</h1>
                <h1 class="show_detail_body">{{ deviceData.device_size ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Firmware Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.firmware_type ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Firmware Version:</h1>
                <h1 class="show_detail_body">{{ deviceData.firmware_version ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Device Name:</h1>
                <h1 class="show_detail_body">{{ deviceData.device_name ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Manufactured Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.manufactured_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Physical Location:</h1>
                <h1 class="show_detail_body">{{ deviceData.physical_location ?? '' }}</h1>
            </div>
                
        </div>

        <!-- THIS IS THE MONITOR SECTION -->
        <div v-if="deviceCategory === 'Monitor' && deviceData" class="pt-2 grid grid-cols-2 gap-x-6 gap-y-2">
            <div class="flex">
                <h1 class="show_detail_head">Warranty Start Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_start_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Warranty End Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.warranty_end_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Manufactured Date:</h1>
                <h1 class="show_detail_body">{{ deviceData.manufactured_date ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Monitor Size:</h1>
                <h1 class="show_detail_body">{{ deviceData.monitor_size ?? '' }}</h1>
            </div>
            <div class="flex">
                <h1 class="show_detail_head">Monitor Type:</h1>
                <h1 class="show_detail_body">{{ deviceData.monitor_type ?? '' }}</h1>
            </div>
        </div>

        
        
    </SectionTemplate>

    <!-- THIS IS THE DEVICE ATTACHMENTS SECTION -->
    <SectionTemplate
        v-if="deviceData?.devices_id"
        templateName="Device Attachments"
    >
        <DeviceFileViewer
            :devices-id="Number(deviceData.devices_id)"
        />
    </SectionTemplate>


    <SectionTemplate v-if="items.length > 0" template-name="Workbench Items">
        <div class="relative overflow-x-auto">
                <table class="w-full table-fixed text-sm text-left rtl:text-right text-gray-500">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" class="px-6 py-3 w-[8vw]">
                            Brand
                        </th>
                        <th scope="col" class="px-6 py-3 w-[8vw]">
                            Category
                        </th>
                        <th scope="col" class="px-6 py-3 w-[9vw]">
                            Serial Number
                        </th>
                        <th scope="col" class="px-6 py-3 w-[8vw]">
                            Inventory Number
                        </th>
                        <th scope="col" class="px-6 py-3 w-[8vw]">
                            Model
                        </th>
                        <th scope="col" class="px-6 py-3 w-[9vw]">
                            Status
                        </th>
                        <th scope="col" class="px-6 py-3 w-[8vw]">
                            Client
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr 
                        v-for="item in paginatedItems" 
                        :key="item.devices_id" 
                        @dblclick="openDeviceDetails(item.serial_number, item.category)" 
                        :class="[
                                'border-b border-gray-200 cursor-pointer transition-colors duration-150',
                                selectedRows.has(item.devices_id)
                                    ? 'bg-blue-200 hover:bg-blue-300'
                                    : 'bg-white hover:bg-gray-200'
                            ]"
                        >
                        <td scope="row" class="px-6 py-4 font-medium text-gray-900 w-[8vw] break-words whitespace-normal">
                            {{ item.brand ?? '' }}
                        </td>
                        <td class="px-6 py-4 w-[8vw] break-words whitespace-normal">
                            {{ item.category ?? '' }}
                        </td>
                        <td class="px-6 py-4 w-[9vw] break-words whitespace-normal">
                            {{ item.serial_number ?? '' }}
                        </td>
                        <td class="px-6 py-4 w-[8vw] break-words whitespace-normal">
                            {{ item.inventory_number ?? '' }}
                        </td>
                        <td class="px-6 py-4 w-[8vw] break-words whitespace-normal">
                            {{ item.model ?? '' }}
                        </td>
                        <td class="px-6 py-4 w-[9vw] break-words whitespace-normal">
                            {{ item.status_description ?? '' }}
                        </td>
                        <td class="px-6 py-4 w-[8vw] break-words whitespace-normal">
                            {{ item.client_name ?? '' }}
                        </td>
                        
                    </tr>

                </tbody>
            </table>


            <!-- Pagination component -->
            <div class="pagination-overall-container">
                <vue-awesome-paginate
                :total-items="items.length"
                :items-per-page="itemsPerPage"
                :max-pages-shown="10"
                :show-ending-buttons="true"
                :show-breakpoint-buttons="false"
                v-model="currentPage"
                paginate-buttons-class="paginate-buttons"
                active-page-class="active-page"
                />
            </div>

            
        </div>

        <div class="pt-10">
            <div class="w-1/2 flex mb-6 group">
                <TextLabel fieldName="Serial Number: " />

                <input
                    list="allSerialNumbers"
                    name="serial_number"
                    id="serial_number"
                    :class="[option_field_class]"
                    v-model="serial_number"
                    autocomplete="off"
                >

                <datalist id="allSerialNumbers">
                    <option
                        v-for="sn in allSerialNumbers"
                        :key="sn"
                        :value="sn"
                    ></option>
                </datalist>

            </div>

            

            <div class="flex justify-between">
                <AddItemButton button-name="Remove" @click="removeFromWorkbench()"/>
                <AddItemButton button-name="Add" @click="addToWorkbench()"/>
            </div>
        </div>
    </SectionTemplate>




    
</div>
</template>

<script setup>
import SectionTemplate from './SectionTemplate.vue';
import { ref, computed, onMounted, watch } from 'vue';
import axios from 'axios';
import {useBaseURLComposable} from '@/composable/useUrlcomposable'

import AddItemButton from '@/components/AddItemButton.vue';
import TextField from '@/components/Fields/TextField.vue';
import TextLabel from '@/components/Fields/TextLabel.vue';
import DeviceFileViewer from '@/components/DeviceFileViewer.vue';

import { option_field_class } from '@/utils/descriptions';

import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const deviceData = ref(null);
const deviceCategory = ref(null);
const errorMessage = ref(null);



const items = ref([]);
const currentPage = ref(1)
const itemsPerPage = 10

// Get the posts for the current page
const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return items.value.slice(start, end);
});

// Highlight Rows
const selectedRows = ref(new Set())

const serial_number = ref()
const allSerialNumbers = ref([]);


async function getDeviceDetails() {
    const serial_number = route.params.serial_number;
    const category = route.query.category;

    console.log("Serial Number:", serial_number);
    console.log("Category:", category);

    if (!serial_number || !category) {
        errorMessage.value = "Serial number or category is missing.";
        alert(errorMessage.value)
        return;
    }

    deviceData.value = null;
    deviceCategory.value = category;

    try {
        const response = await axios.get(`${useBaseURLComposable()}get-item-sn/`, {
            params: {
                serial_number: serial_number,
                category: category,
            }
        });

        console.log(response.data)

        deviceData.value = response.data
        console.log("Device ID:", deviceData.value.devices_id);
        
    } catch (error) {
        if (error.response?.status === 401) {
            router.push({name: 'UserLogin' });
            alert("Please Log In Again")
        }
        console.error('Error creating item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }
}

async function addToWorkbench() {

    // Validate serial number
    if (!serial_number.value?.trim()) {
        alert("Serial number is missing.");
        return;
    }

    // Validate workbench
    if (deviceData.value?.workbench_id == null) {
        alert("No workbench was found.");
        return;
    }

    try {
        const workbench_id = deviceData.value.workbench_id;

        const token = localStorage.getItem('token');

        const response = await axios.put(
            `${useBaseURLComposable()}add-to-workbench/`,
            null,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    serial_number: serial_number.value,
                    workbench_id: workbench_id
                }
            }
        );

        alert(response.data.message);
        console.log(response.data.message);

        // Clear the serial number input
        serial_number.value = "";

        // Refresh the workbench table
        await getDeviceWorkbench();

    } catch (error) {

        const errorData = error.response?.data?.detail;

        console.error("Full Error:", error);
        console.error("Error Details:", errorData);

        alert(
            errorData?.message ||
            "Failed to add device to workbench."
        );
    }
}

async function removeFromWorkbench() {

    if (!serial_number.value?.trim()) {
        alert("Serial number is missing.");
        return;
    }

    if (deviceData.value?.workbench_id == null) {
        alert("No workbench was found.");
        return;
    }

    try {
        const workbench_id = deviceData.value.workbench_id;
        const token = localStorage.getItem('token');

        const response = await axios.put(
            `${useBaseURLComposable()}remove-from-workbench/`,
            null,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    serial_number: serial_number.value,
                    workbench_id: workbench_id
                }
            }
        );

        alert(response.data.message);

        // Clear the serial number input
        serial_number.value = "";

        // Refresh the device details and workbench table
        await getDeviceDetails();
        await getDeviceWorkbench();

    } catch (error) {
        const errorData = error.response?.data?.detail;

        console.error("Full Error:", error);
        console.error("Error Details:", errorData);

        alert(errorData?.message || "Failed to remove device.");
    }
}

async function getDeviceWorkbench() {
    items.value = [];

    // Check whether device details were retrieved
    if (!deviceData.value) {
        alert("No Device Data")
        return;
    }


    const workbench_id = deviceData.value.workbench_id;

    // Check whether the device belongs to a workbench
    if (workbench_id == null || workbench_id === "") {
        return;
    }

    const serial_number = route.params.serial_number;
    console.log("Workbench Serial Number:", serial_number);
    console.log("Device:", deviceData.value);
    console.log("Device Workbench:", deviceData.value.workbench_id);

    if (!serial_number) {
        errorMessage.value = "Serial number is missing.";
        alert(errorMessage.value)
        return;
    }

    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-items/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                workbench_id: deviceData.value.workbench_id, 
            }
        });

        items.value = response.data
        console.log(items.value)
        
    } catch (error) {
        console.error('Error finding item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }
}

async function getAllSerialNumbers() {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.get(
            `${useBaseURLComposable()}get-serial-numbers/`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        allSerialNumbers.value = response.data;

        console.log("All Serial Numbers:", allSerialNumbers.value);

    } catch (error) {
        console.error(
            "Error retrieving serial numbers:",
            error.response?.data || error.message
        );

        alert("Failed to retrieve serial numbers.");
    }
}

onMounted(() => {
  getAllSerialNumbers();
});

// Automatically retrieve device when URL parameters change,
// including when the component first loads.
watch(
    () => [route.params.serial_number, route.query.category],
    async () => {
        await getDeviceDetails();
        await getDeviceWorkbench();
    },
    { immediate: true }
);
</script>

<style scoped>
.show_detail_head {
    padding: 10px;
    background-color: oklch(27.8% 0.033 256.848);
    color: white;
    font-weight: bold;
    width: 10rem;
    border-top-left-radius: 10px; 
    border-bottom-left-radius: 10px; 
}

.show_detail_body {
    padding: 10px;
    background-color: white;
    font-weight: bold;
    width: 100%;
    border: 1px solid oklch(27.8% 0.033 256.848);
    border-top-right-radius: 10px; 
    border-bottom-right-radius: 10px; 
}

.pagination-overall-container {
    display: flex;
    justify-content: center;
}

:global(.pagination-container) {
  display: flex;
  column-gap: 20px;
  padding: 20px;
}

:global(.paginate-buttons) {
  height: 40px;
  width: 40px;
  border-radius: 5px;
  cursor: pointer;
  background-color: white;
  border: 1px solid rgb(240, 240, 240);
  color: black;
}

:global(.paginate-buttons:hover) {
  background-color: #d8d8d8;
}

:global(.active-page) {
  background-color: #3498db;
  border: 1px solid #3498db;
  color: white;
}

:global(.active-page:hover) {
  background-color: #2988c8;
}


.material-symbols-outlined {
  font-variation-settings:
  'FILL' 0,
  'wght' 400,
  'GRAD' 0,
  'opsz' 24
}

</style>