import axios from 'axios';

import {
    useBaseURLComposable
} from '@/composable/useUrlcomposable';


export async function uploadDeviceFiles(devices_id, files) {

    if (!files || files.length === 0) {

        return null;

    }

    const token = localStorage.getItem('token');

    const formData = new FormData();

    files.forEach(file => {

        formData.append('files', file);

    });

    try {

        const response = await axios.post(
            `${useBaseURLComposable()}upload-device-files/`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    devices_id: devices_id
                }
            }
        );

        return response.data;

    } catch (error) {

        console.error(
            "Error uploading device files:",
            error.response?.data || error.message
        );

        throw error;

    }

}

export async function getDeviceFiles(devices_id) {

    const token = localStorage.getItem('token');

    const response = await axios.get(
        `${useBaseURLComposable()}get-device-files/`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                devices_id: devices_id
            }
        }
    );

    return response.data;

}

export async function getDeviceFile(file_id) {

    const token = localStorage.getItem('token');

    const response = await axios.get(
        `${useBaseURLComposable()}get-device-file/`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                file_id: file_id
            },
            responseType: 'blob'
        }
    );

    return URL.createObjectURL(response.data);

}