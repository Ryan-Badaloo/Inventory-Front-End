<template>
    <div class="mt-8 mb-6 border border-gray-300 rounded-lg p-4">

        <div class="flex justify-between items-center mb-4">

            <h1 class="text-xl font-bold text-black">
                Device Attachments
            </h1>

            <span class="text-sm text-gray-500">
                {{ files.length }} / 3 Files
            </span>

        </div>

        <!-- FILE UPLOAD AREA -->
        <label
            :for="`${prefix}_attachments`"
            class="flex flex-col items-center justify-center
                   w-full min-h-32 border-2 border-dashed
                   border-gray-300 rounded-lg bg-gray-50"
            :class="[
                files.length >= 3 || disabled
                    ? 'opacity-50 cursor-not-allowed'
                    : 'cursor-pointer hover:bg-blue-50 hover:border-blue-500'
            ]"
        >

            <span class="material-icons !text-4xl text-blue-500">
                cloud_upload
            </span>

            <span class="font-semibold text-gray-700 mt-2">
                Click to attach files
            </span>

            <span class="text-sm text-gray-500 mt-1">
                JPG, JPEG, PNG, WEBP or PDF
            </span>

            <span class="text-xs text-gray-500">
                Maximum 3 files, 10 MB each
            </span>

        </label>

        <!-- FILE INPUT -->
        <input
            :id="`${prefix}_attachments`"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            multiple
            class="hidden"
            :disabled="files.length >= 3 || disabled"
            @change="handleFiles"
        />

        <!-- SELECTED FILES -->
        <div
            v-if="files.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2
                   md:grid-cols-3 gap-4 mt-4"
        >

            <div
                v-for="(file, index) in files"
                :key="index"
                class="relative border border-gray-300
                       rounded-lg bg-white overflow-hidden"
            >

                <!-- IMAGE PREVIEW -->
                <img
                    v-if="isImage(file)"
                    :src="previewUrls[index]"
                    class="w-full h-40 object-contain bg-gray-100"
                    :alt="file.name"
                />

                <!-- PDF PREVIEW -->
                <div
                    v-else
                    class="h-40 flex flex-col items-center
                           justify-center bg-gray-100"
                >

                    <span class="material-icons !text-6xl text-red-500">
                        picture_as_pdf
                    </span>

                    <span class="text-sm text-gray-500">
                        PDF Document
                    </span>

                </div>

                <!-- FILE INFORMATION -->
                <div class="p-3">

                    <p
                        class="text-sm font-semibold text-gray-800 truncate"
                        :title="file.name"
                    >
                        {{ file.name }}
                    </p>

                    <p class="text-xs text-gray-500 mt-1">
                        {{ formatFileSize(file.size) }}
                    </p>

                </div>

                <!-- REMOVE FILE -->
                <button
                    type="button"
                    @click="removeFile(index)"
                    :disabled="disabled"
                    class="absolute top-2 right-2
                           material-icons text-white bg-red-500
                           hover:bg-red-700 rounded-full p-1
                           cursor-pointer disabled:opacity-50"
                >
                    close
                </button>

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


defineProps({

    prefix: {
        type: String,
        required: true
    },

    disabled: {
        type: Boolean,
        default: false
    }

});


const files = defineModel({
    type: Array,
    default: () => []
});


const previewUrls = ref([]);

const MAX_FILES = 3;

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const allowedExtensions = [
    '.jpg',
    '.jpeg',
    '.png',
    '.webp',
    '.pdf'
];


function handleFiles(event) {

    const selectedFiles = Array.from(event.target.files);

    const updatedFiles = [...files.value];

    for (const file of selectedFiles) {

        if (updatedFiles.length >= MAX_FILES) {

            alert("You can only attach a maximum of 3 files.");

            break;

        }

        const extension = file.name
            .slice(file.name.lastIndexOf('.'))
            .toLowerCase();

        if (!allowedExtensions.includes(extension)) {

            alert(`${file.name} is not an allowed file type.`);

            continue;

        }

        if (file.size === 0) {

            alert(`${file.name} is empty.`);

            continue;

        }

        if (file.size > MAX_FILE_SIZE) {

            alert(`${file.name} exceeds the 10 MB file size limit.`);

            continue;

        }

        const duplicate = updatedFiles.some(existingFile =>
            existingFile.name === file.name &&
            existingFile.size === file.size &&
            existingFile.lastModified === file.lastModified
        );

        if (duplicate) {

            alert(`${file.name} has already been attached.`);

            continue;

        }

        updatedFiles.push(file);

    }

    files.value = updatedFiles;

    event.target.value = '';

}


function removeFile(index) {

    files.value = files.value.filter(
        (_, fileIndex) => fileIndex !== index
    );

}


function isImage(file) {

    return /\.(jpg|jpeg|png|webp)$/i.test(file.name);

}


function formatFileSize(size) {

    if (size < 1024) {

        return `${size} B`;

    }

    if (size < 1024 * 1024) {

        return `${(size / 1024).toFixed(2)} KB`;

    }

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;

}


function clearPreviewUrls() {

    previewUrls.value.forEach(url => {

        if (url) {

            URL.revokeObjectURL(url);

        }

    });

    previewUrls.value = [];

}


watch(files, (newFiles) => {

    clearPreviewUrls();

    previewUrls.value = newFiles.map(file => {

        return isImage(file)
            ? URL.createObjectURL(file)
            : null;

    });

}, {
    immediate: true
});


onBeforeUnmount(() => {

    clearPreviewUrls();

});

</script>