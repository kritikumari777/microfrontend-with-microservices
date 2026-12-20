const addressData = {

    header: "Please Enter the address",

    fields: [
        {
            label: "Enter Full Name",
            name: "fullName",
            type: "text",
            placeholder: "Full Name"
        },
        {
            label: "Enter Phone no",
            name: "phone",
            type: "number",
            placeholder: "Phone no"
        },
        {
            label: "Enter Address",
            name: "address",
            type: "text",
            placeholder: "Address"
        },
        {
            label: "Enter City",
            name: "city",
            type: "text",
            placeholder: "City"
        },
        {
            label: "State",
            name: "state",
            type: "text",
            placeholder: "State"
        },
        {
            label: "Enter Pin Code",
            name: "pinCode",
            type: "number",
            placeholder: "Pin Code"
        },
    ],

    btnFields: {
        btnAddAddressText: "Add address",
        saveBtnText: "Save Address",
        saveBtnType: "submit",
        changeBtnText: "Change Address",
        changeBtnType: "submit",
    },

    addressText : {
        fullName: "Full Name",
        phone: "Phone no",
        address: "Address",
        city: "City",
        state: "State",
        pinCode: "Pin Code"
    }
}


export {
    addressData,
}