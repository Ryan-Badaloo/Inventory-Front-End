<template>

    <div class="mt-8 border border-gray-300 rounded-lg p-4">

        <h1 class="text-xl font-bold mb-4">
            Device Attachments
        </h1>

        <p v-if="loading" class="text-gray-500">
            Loading attachments...
        </p>

        <p v-else-if="errorMessage" class="text-red-500">
            {{ errorMessage }}
        </p>

        <p v-else-if="files.length === 0" class="text-gray-500">
            No attachments found.
        </p>

        <div
            v-else
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
        >

            <div
                v-for="file in files"
                :key="file.file_id"
                class="border border-gray-300 rounded-lg overflow-hidden"
            >

                <a
                    :href="file.url"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    <img
                        v-if="isImage(file.file_name)"
                        :src="file.url"
                        :alt="file.file_name"
                        class="w-full h-48 object-contain bg-gray-100"
                    />

                    <div
                        v-else
                        class="h-48 flex flex-col justify-center
                               items-center bg-gray-100"
                    >

                        <span class="material-icons !text-6xl text-red-500">
                            picture_as_pdf
                        </span>

                        <span class="text-sm text-gray-500">
                            View PDF
                        </span>

                    </div>

                </a>

                <div class="p-3">

                    <p
                        class="font-semibold text-sm truncate"
                        :title="file.file_name"
                    >
                        {{ file.file_name }}
                    </p>

                    <a
                        :href="file.url"
                        :download="file.file_name"
                        class="text-blue-500 hover:text-blue-700 text-sm"
                    >
                        Download File
                    </a>

                </div>

            </div>

        </div>

    </div>

</template>


<script setup>

import {
    ref,
    watch,
    onBeforeUnmount
} from 'vue';

import {
    getDeviceFiles,
    getDeviceFile
} from '@/utils/deviceFiles';


const props = defineProps({

    devicesId: {
        type: Number,
        required: true
    }

});


const files = ref([]);

const loading = ref(false);

const errorMessage = ref(null);

let requestVersion = 0;


function isImage(filename) {

    return /\.(jpg|jpeg|png|webp)$/i.test(filename);

}


function clearFiles() {

    files.value.forEach(file => {

        URL.revokeObjectURL(file.url);

    });

    files.value = [];

}


async function loadFiles() {

    const version = ++requestVersion;

    clearFiles();

    errorMessage.value = null;

    if (!props.devicesId) {

        loading.value = false;

        return;

    }

    loading.value = true;

    const loadedFiles = [];

    try {

        const results = await getDeviceFiles(props.devicesId);

        for (const file of results) {

            if (version !== requestVersion) return;

            const url = await getDeviceFile(file.file_id);

            if (version !== requestVersion) {

                URL.revokeObjectURL(url);

                return;

            }

            loadedFiles.push({

                ...file,

                url: url

            });

        }

        files.value = loadedFiles;

    } catch (error) {

        console.error(
            "Failed to retrieve attachments:",
            error.response?.data || error.message
        );

        if (version === requestVersion) {

            errorMessage.value = "Failed to load device attachments.";

        }

    } finally {

        if (files.value !== loadedFiles &&
            files.value.length === 0) {

            loadedFiles.forEach(file => {

                URL.revokeObjectURL(file.url);

            });

        } else if (version !== requestVersion) {

            loadedFiles.forEach(file => {

                URL.revokeObjectURL(file.url);

            });

        }

        if (version === requestVersion) {

            loading.value = false;

        }

    }

}


watch(
    () => props.devicesId,
    loadFiles,
    {
        immediate: true
    }
);


onBeforeUnmount(() => {

    requestVersion++;

    clearFiles();

});

</script>