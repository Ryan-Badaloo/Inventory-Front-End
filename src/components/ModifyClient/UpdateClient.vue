<template>
    <SectionTemplate templateName="Update Client">

        <form @submit.prevent="updateClient">

            <div class="grid grid-cols-2 gap-x-6">

                <h2 class="text-xl font-semibold text-slate-500">
                    {{ clientData?.email }}
                </h2>

            </div>

            <br>

            <hr>

            <br>

            <div class="grid grid-cols-2 gap-x-6">

                <TextField
                    id="update_client_firstname"
                    labelFor="update_client_firstname"
                    fieldName="First Name:"
                    v-model="firstname"
                />

                <TextField
                    id="update_client_lastname"
                    labelFor="update_client_lastname"
                    fieldName="Last Name:"
                    v-model="lastname"
                />

                <TextField
                    id="update_client_email"
                    labelFor="update_client_email"
                    fieldName="New Email:"
                    v-model="email"
                />

                <TextField
                    id="update_client_phone"
                    labelFor="update_client_phone"
                    fieldName="Phone Number:"
                    v-model="phone_number"
                />

                <TextField
                    id="update_client_position"
                    labelFor="update_client_position"
                    fieldName="Position:"
                    v-model="position"
                />

            </div>
            

            <LocationOptions
                prefix="update_client"
                v-model:parish="parish"
                v-model:location-type="location_type"
                v-model:location="location"
                v-model:unit="unit"
                v-model:division="division"
                v-model:branch="branch"
                :required="false"
            />

            <!-- UPDATE BUTTON -->
            <div class="flex justify-center mt-6">

                <button
                    type="submit"
                    :disabled="updatingClient"
                    class="w-1/5 cursor-pointer py-2 px-4 bg-blue-500 hover:bg-blue-700 text-white font-semibold rounded-md shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {{ updatingClient ? 'Updating...' : 'Update Client' }}
                </button>

            </div>

        </form>

    </SectionTemplate>
</template>

<script setup>
import { ref, watch } from 'vue';
import axios from 'axios';

import SectionTemplate from '@/components/SectionTemplate.vue';
import TextField from '@/components/Fields/TextField.vue';
import LocationOptions from '@/components/AddDevice/LocationOptions.vue';

import { useBaseURLComposable } from '@/composable/useUrlcomposable';

import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

// Existing client information
const existingEmail = ref(null);

const updatingClient = ref(false);

const clientData = ref(null);


const refs = {
    firstname: ref(null),
    lastname: ref(null),
    email: ref(null),
    phone_number: ref(null),
    position: ref(null),

    parish_id: ref(null),
    ltype_id: ref(null),
    location_id: ref(null),
    unit_id: ref(null),
    division_id: ref(null),
    branch_id: ref(null)
};

const {
    firstname,
    lastname,
    email,
    phone_number,
    position,

    parish_id: parish,
    ltype_id: location_type,
    location_id: location,
    unit_id: unit,
    division_id: division,
    branch_id: branch
} = refs;

async function getClientDetails() {
    const client_id = route.params.client_id

    console.log("Client ID in function: ", client_id)

    if (!client_id) {
        alert("Error Finding Client");
        return;
    }

    clientData.value = null;

    try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${useBaseURLComposable()}get-client/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: {
                id: client_id,
            }
        });

        clientData.value = response.data

        for (const item in clientData.value) {
            if (clientData.value[item] == undefined || clientData.value[item] == null) {
                clientData.value[item] = "";
            }
        }

        console.log("Client Data: ", clientData.value)

        // Populate fields with matching names
        for (const key in refs) {
            if (Object.prototype.hasOwnProperty.call(clientData.value, key)) {
                console.log("Client Data Key: ", clientData[key])
                refs[key].value = clientData.value[key];
                console.log(key, ": ", refs[key].value)
            }
        }

        
    } catch (error) {
        if (error.response?.status === 401) {
            router.push({name: 'UserLogin' });
            alert("Please Log In Again")
        }
        console.error('Error creating item:', error.response?.data || error.message);
        alert("Failed to find item. Check console.");
    }

}

// Update the client's information
async function updateClient() {
    const client_id = route.params.client_id

    const client = {
        firstname: firstname.value,
        lastname: lastname.value,
        email: email.value,
        phone_number: phone_number.value,
        position: position.value,

        parish_id: parish.value,
        ltype_id: location_type.value,
        location_id: location.value,
        unit_id: unit.value,
        division_id: division.value,
        branch_id: branch.value
    };


    // Remove fields that have not been filled in
    for (const key in client) {

        if (typeof client[key] === "string") {
            client[key] = client[key].trim();
        }

        if (
            client[key] === null ||
            client[key] === undefined ||
            client[key] === ""
        ) {
            delete client[key];
        }
    }


    // Ensure at least one field is being updated
    if (Object.keys(client).length === 0) {
        alert("Please enter at least one field to update.");
        return;
    }


    updatingClient.value = true;

    try {

        const token = localStorage.getItem('token');


        // Submit the updated client information
        const response = await axios.put(
            `${useBaseURLComposable()}update-client/`,
            client,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    client_id: client_id
                }
            }
        );


        alert(response.data.message);


    } catch (error) {

        console.error(
            "Error updating client:",
            error.response?.data || error.message
        );

        const detail = error.response?.data?.detail;

        alert(
            detail?.message ||
            (typeof detail === "string" ? detail : null) ||
            "Failed to update client. Check console."
        );

    } finally {

        updatingClient.value = false;

    }
}


watch(
    () => [
        route.params.client_id,
    ],
    () => {
        console.log("Client ID: ", route.params.client_id)
        getClientDetails();
        
    },
    { immediate: true }
);

</script>