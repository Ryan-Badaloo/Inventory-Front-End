<template>
<div>
    <div class="space-y-5 p-2">
        <!-- THIS IS THE DEVICE SECTION -->
        <div class="space-y-4">
            <div v-if="deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Device Identification</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Category</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.category ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Brand</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.brand ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Model</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.model ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Serial Number</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.serial_number ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Inventory Number</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.inventory_number ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Status</p>
                    <p class="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{{ deviceData.status_description ?? '—' }}</p>
                </div>
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Location Information</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Parish</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.parish_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Location Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.ltype_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Location</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.location_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Division</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.division_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Branch</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.branch_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Client Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.client_name ?? '—' }}</p>
                </div>
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Asset Tracking</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Supplier Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.supplier_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Device Cost</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.device_cost ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Delivery Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.delivery_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Deployment Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.deployment_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Deployed By</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.deployed_by ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Repaired Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.repaired_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Return Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.return_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">BOS Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bos_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">BOS By</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bos_by ?? '—' }}</p>
                </div>
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Quality Assurance</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Added By</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.added_by ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Last Updated By</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.last_updated_by ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Workbench</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.workbench_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Workbench</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.workbench_id ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Verification</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.verification ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Verified By</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.verified_by ?? '—' }}</p>
                </div>
            </div>

        </div>

        <!-- THIS IS THE LAPTOP SECTION -->
        <div class="pt-2">
            <div v-if="deviceCategory === 'Laptop' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">CPU Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.cpu_type ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Hard Disk Capacity</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.hard_disk_capacity ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Memory Capacity</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_capacity ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Processor Speed</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.processor_speed ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Processor Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.processor_type ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Computer Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.computer_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Mac Address</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.mac_address ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Operating System</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.operating_system ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Microsoft Office Version</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.microsoft_office_version ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Antivirus</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.antivirus ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Pdf</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.pdf_reader ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Warranty Start Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_start_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Warranty End Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_end_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Manufactured Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.manufactured_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Memory Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_type }}</p>
                </div>

            </div>

        </div>

        <!-- THIS IS THE DESKTOP SECTION -->
        <div v-if="deviceCategory === 'Desktop' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">CPU Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.cpu_type ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Hard Disk Capacity</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.hard_disk_capacity ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Memory Capacity</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_capacity ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Processor Speed</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.processor_speed ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Processor Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.processor_type ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Computer Name</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.computer_name ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Mac Address</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.mac_address ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Operating System</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.operating_system ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Microsoft Office Version</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.microsoft_office_version ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Antivirus</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.antivirus ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Pdf</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.pdf_reader ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty Start Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_start_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty End Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_end_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Manufactured Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.manufactured_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Memory Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_type ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Form Factor</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.form_factor ?? '—' }}</p>
            </div>

        </div>



        <!-- THIS IS THE SERVER SECTION -->
        <div class="pt-2">
            <div v-if="deviceCategory === 'Server' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">CPU Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.cpu_type ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Hard Disk Capacity</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.hard_disk_capacity ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Memory Capacity</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_capacity ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Processor Speed</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.processor_speed ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Processor Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.processor_type ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Computer Name</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.computer_name ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Mac Address</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.mac_address ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Operating System</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.operating_system ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Microsoft Office Version</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.microsoft_office_version ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Antivirus</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.antivirus ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Pdf</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.pdf_reader ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Warranty Start Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_start_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Warranty End Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_end_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Manufactured Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.manufactured_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Memory Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_type ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Form Factor</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.form_factor ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Raid Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.raid_type ?? '—' }}</p>
                </div>

            </div>

        </div>



        <!-- THIS IS THE TABLET SECTION -->
        <div v-if="deviceCategory === 'Tablet' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">IMEI Number</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.imei_number ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Operating System</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.operating_system ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Version</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.version ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Hard Disk Capacity</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.hard_disk_capacity ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Memory Capacity</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.memory_capacity ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty Start Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_start_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty End Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_end_date ?? '—' }}</p>
            </div>
        </div>

        <div v-if="deviceCategory === 'Tablet' && deviceData && deviceData.bag_exists == true" class="mt-6">
            <div class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Bag Information</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Brand</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_brand ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Model</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_model ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Ministry Number</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_ministry_number ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Delivery Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_delivery_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Assignment Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_assignment_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">BOS Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_bos_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Bag Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_type ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Bag Fabric Type</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.bag_fabric_type ?? '—' }}</p>
                </div>
            </div>
        </div>

        <div v-if="deviceCategory === 'Tablet' && deviceData  && deviceData.adapter_exists == true" class="mt-6">
            <div class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">Adapter Information</h2>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Serial Number</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_serial_number ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Brand</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_brand ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Model</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_model ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Ministry Number</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_ministry_number ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Delivery Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_delivery_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">Assignment Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_assignment_date ?? '—' }}</p>
                </div>
                <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                    <p class="text-sm font-medium text-slate-500">BOS Date</p>
                    <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.adapter_bos_date ?? '—' }}</p>
                </div>
            </div>
        </div>



        <!-- THIS IS THE MOUSE KEYBOARD SECTION -->
        <div v-if="(deviceCategory === 'Mouse' || deviceCategory === 'Keyboard') && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Connection Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.connection_type ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE SCANNER SECTION -->
        <div v-if="deviceCategory === 'Scanner' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Connection Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.connection_type ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE SURGE PROTECTOR SECTION -->
        <div v-if="deviceCategory === 'Surge Protector' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Number Of Outlets</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.number_of_outlets ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE UPS SECTION -->
            <div v-if="deviceCategory === 'UPS' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Number Of Outlets</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.number_of_outlets ?? '—' }}</p>
            </div>
        </div>

        <!-- THIS IS THE SPEAKER SECTION -->
        <div v-if="deviceCategory === 'Speaker' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Number Of Speakers</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.number_of_speakers ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Speaker Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.speaker_type ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE OTHER EQUIPMENT SECTION -->
        <div v-if="deviceCategory === 'Other Equipment' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Equipment type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.equipment_type ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE PRINTER SECTION -->
        <div v-if="deviceCategory === 'Printer' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">IP Address ID</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.ip_address ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Feature ID</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.feature ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Connection Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.connection_type ?? '—' }}</p>
            </div>
        </div>

        <!-- THIS IS THE CRAV SECTION -->
        <div v-if="deviceCategory === 'CRAV' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Name</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.name ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">IP Address ID</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.ip_address ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Mac Address</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.mac_address ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Meeting Room</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.meeting_room ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Equipment Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.equipment_type ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE NETWORK SWITCH SECTION -->
        <div v-if="deviceCategory === 'Network Switch' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty Start Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_start_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty End Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_end_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Mac Address</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.mac_address ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Device Size</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.device_size ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Firmware Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.firmware_type ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Firmware Version</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.firmware_version ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Device Name</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.device_name ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Manufactured Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.manufactured_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Physical Location</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.physical_location ?? '—' }}</p>
            </div>
                
        </div>

        <!-- THIS IS THE MONITOR SECTION -->
        <div v-if="deviceCategory === 'Monitor' && deviceData" class="grid grid-cols-1 xl:grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
                <h2 class="col-span-full bg-slate-800 px-5 py-3 text-sm font-semibold tracking-wide text-white">{{ deviceCategory }} Specifications</h2>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty Start Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_start_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Warranty End Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.warranty_end_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Manufactured Date</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.manufactured_date ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Monitor Size</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.monitor_size ?? '—' }}</p>
            </div>
            <div class="grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-1 sm:gap-4 bg-white px-5 py-3 hover:bg-slate-50">
                <p class="text-sm font-medium text-slate-500">Monitor Type</p>
                <p class="min-w-0 text-sm font-medium text-slate-900 break-words">{{ deviceData.monitor_type ?? '—' }}</p>
            </div>
        </div>

        
        
    </div>
    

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