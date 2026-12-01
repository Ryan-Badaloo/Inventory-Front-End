<template>
    <SectionTemplate templateName="Update Client">

        <form @submit.prevent="updateClient">

            <div class="grid grid-cols-2 gap-x-6">

                <TextField
                    id="existing_client_email"
                    labelFor="existing_client_email"
                    fieldName="Existing Email:"
                    v-model="existingEmail"
                />

            </div>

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
import { ref } from 'vue';
import axios from 'axios';

import SectionTemplate from '@/components/SectionTemplate.vue';
import TextField from '@/components/Fields/TextField.vue';
import LocationOptions from '@/components/AddDevice/LocationOptions.vue';

import { useBaseURLComposable } from '@/composable/useUrlcomposable';


// Existing client information
const existingEmail = ref(null);

const updatingClient = ref(false);


// Updated client information
const firstname = ref(null);
const lastname = ref(null);
const email = ref(null);
const phone_number = ref(null);
const position = ref(null);


// Location information
const parish = ref(null);
const location_type = ref(null);
const location = ref(null);
const unit = ref(null);
const division = ref(null);
const branch = ref(null);


// Update the client's information
async function updateClient() {

    if (!existingEmail.value?.trim()) {
        alert("Please enter the client's existing email address.");
        return;
    }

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


        // Retrieve the existing client's ID
        const clientResponse = await axios.get(
            `${useBaseURLComposable()}get-client-by-email/`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    email: existingEmail.value.trim()
                }
            }
        );


        const existingClient = clientResponse.data;


        // Clear the previous unit if the location changes
        // and no new unit has been selected
        if (
            client.location_id !== undefined &&
            Number(client.location_id) !== Number(existingClient.location_id) &&
            client.unit_id === undefined
        ) {
            client.unit_id = null;
        }


        // Submit the updated client information
        const response = await axios.put(
            `${useBaseURLComposable()}update-client/`,
            client,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    client_id: existingClient.client_id
                }
            }
        );


        alert(response.data.message);


        // Clear the form after a successful update
        clearFields();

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


// Clear fields after a successful update
function clearFields() {

    existingEmail.value = null;

    firstname.value = null;
    lastname.value = null;
    email.value = null;
    phone_number.value = null;
    position.value = null;

    parish.value = null;
    location_type.value = null;
    location.value = null;
    unit.value = null;
    division.value = null;
    branch.value = null;

}

</script>