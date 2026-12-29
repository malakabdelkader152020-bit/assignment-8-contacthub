
var contacts = [];
var editId = null;

// Get HTML Elements
var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");

var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");

var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");

var rowData = document.getElementById("rowData");
var searchInput = document.getElementById("searchInput");

var totalContacts = document.getElementById("totalContacts");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
var contactsCount = document.getElementById("contactsCount");

var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var contactForm = document.getElementById("contactForm");
var modalElement = document.getElementById("addContactModal");


// 1. Get Data From LocalStorage

var savedContacts = localStorage.getItem("contacts");

if (savedContacts != null) {
    contacts = JSON.parse(savedContacts);
}


// 2. Save Data In LocalStorage

function saveToLocalStorage() {

    localStorage.setItem("contacts", JSON.stringify(contacts));

}


// 3. Clear Form

function clearForm() {

    contactForm.reset();

    editId = null;

    saveContactBtn.classList.remove("d-none");
    updateContactBtn.classList.add("d-none");

    document.getElementById("addContactModalLabel").innerText =
        "Add New Contact";

}


// 4. Update Dashboard Numbers

function updateCounts() {

    var favoriteNumber = 0;
    var emergencyNumber = 0;

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].favorite == true) {
            favoriteNumber++;
        }

        if (contacts[i].emergency == true) {
            emergencyNumber++;
        }

    }

    totalContacts.innerText = contacts.length;
    contactsCount.innerText = contacts.length;

    favoritesCount.innerText = favoriteNumber;
    emergencyCount.innerText = emergencyNumber;

}


// 5. Display Contacts

function displayContacts(list) {

    rowData.innerHTML = "";

    if (list.length == 0) {

        rowData.innerHTML = `
            <div class="col-12 text-center py-5">
                <h4>No contacts found</h4>
                <p>Click "Add Contact" to get started</p>
            </div>
        `;

        return;
    }

    for (var i = 0; i < list.length; i++) {

        var contact = list[i];

        var initials = contact.name
            .split(" ")
            .map(function(word) {
                return word.charAt(0);
            })
            .join("")
            .substring(0, 2)
            .toUpperCase();

        var groupName = contact.group || "other";

        var favoriteClass = "";
        var favoriteIcon = "far fa-star";

        if (contact.favorite == true) {
            favoriteClass = "active";
            favoriteIcon = "fas fa-star";
        }

        var emergencyClass = "";
        var emergencyIcon = "far fa-heart";

        if (contact.emergency == true) {
            emergencyClass = "active";
            emergencyIcon = "fas fa-heart";
        }

        var emergencyTag = "";

        if (contact.emergency == true) {
            emergencyTag = `
                <span class="tag emergency">
                    <i class="fas fa-heartbeat"></i> Emergency
                </span>
            `;
        }

        var card = `
            <div class="col-md-6">

                <div class="contact-card">

                    <div class="contact-header">

                        <div class="contact-avatar bg-primary">
                            ${initials}
                        </div>

                        <div class="contact-info">
                            <h4>${contact.name}</h4>
                        </div>

                    </div>

                    <div class="contact-details">

                        <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${contact.phone}</span>
                        </div>

                        <div class="contact-detail email">
                            <i class="fas fa-envelope"></i>
                            <span>${contact.email || ""}</span>
                        </div>

                        <div class="contact-detail address">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${contact.address || ""}</span>
                        </div>

                    </div>

                    <div class="contact-tags">

                        <span class="tag ${groupName}">
                            ${groupName}
                        </span>

                        ${emergencyTag}

                    </div>

                    <div class="contact-actions">

                        <a href="tel:${contact.phone}"
                           class="contact-action call"
                           title="Call">

                            <i class="fas fa-phone"></i>

                        </a>

                        <a href="mailto:${contact.email || ""}"
                           class="contact-action email"
                           title="Email">

                            <i class="fas fa-envelope"></i>

                        </a>

                        <button class="contact-action favorite ${favoriteClass}"
                                data-id="${contact.id}"
                                data-action="favorite"
                                title="Favorite">

                            <i class="${favoriteIcon}"></i>

                        </button>

                        <button class="contact-action emergency ${emergencyClass}"
                                data-id="${contact.id}"
                                data-action="emergency"
                                title="Emergency">

                            <i class="${emergencyIcon}"></i>

                        </button>

                        <button class="contact-action"
                                data-id="${contact.id}"
                                data-action="edit"
                                title="Edit">

                            <i class="fas fa-edit"></i>

                        </button>

                        <button class="contact-action delete"
                                data-id="${contact.id}"
                                data-action="delete"
                                title="Delete">

                            <i class="fas fa-trash"></i>

                        </button>

                    </div>

                </div>

            </div>
        `;

        rowData.innerHTML += card;

    }

}


// 6. Display Favorites And Emergency Contacts

function displaySideLists() {

    favoritesList.innerHTML = "";
    emergencyList.innerHTML = "";

    for (var i = 0; i < contacts.length; i++) {

        var contact = contacts[i];

        var initials = contact.name
            .split(" ")
            .map(function(word) {
                return word.charAt(0);
            })
            .join("")
            .substring(0, 2)
            .toUpperCase();

        if (contact.favorite == true) {

            favoritesList.innerHTML += `

                <div class="sidebar-contact-card">

                    <div class="sidebar-contact-avatar">
                        ${initials}
                    </div>

                    <div class="sidebar-contact-info">

                        <h5>${contact.name}</h5>
                        <p>${contact.phone}</p>

                    </div>

                    <a href="tel:${contact.phone}"
                       class="sidebar-call-btn favorites-call">

                        <i class="fas fa-phone"></i>

                    </a>

                </div>

            `;

        }

        if (contact.emergency == true) {

            emergencyList.innerHTML += `

                <div class="sidebar-contact-card">

                    <div class="sidebar-contact-avatar">
                        ${initials}
                    </div>

                    <div class="sidebar-contact-info">

                        <h5>${contact.name}</h5>
                        <p>${contact.phone}</p>

                    </div>

                    <a href="tel:${contact.phone}"
                       class="sidebar-call-btn favorites-call">

                        <i class="fas fa-phone"></i>

                    </a>

                </div>

            `;

        }

    }

    if (favoritesList.innerHTML == "") {
        favoritesList.innerHTML = "<p>No favorites yet</p>";
    }

    if (emergencyList.innerHTML == "") {
        emergencyList.innerHTML = "<p>No emergency contacts</p>";
    }

}


// 7. Refresh Everything

function refreshContacts() {

    displayContacts(contacts);

    displaySideLists();

    updateCounts();

}


// 8. Validate Form

function validateForm() {

    var name = fullName.value.trim();
    var phone = phoneNumber.value.trim();
    var email = emailAddress.value.trim();

    if (name.length < 2) {

        Swal.fire("Error", "Please enter a valid name", "error");

        return false;

    }

    var phonePattern = /^[0-9+\-\s()]{7,20}$/;

    if (!phonePattern.test(phone)) {

        Swal.fire("Error", "Please enter a valid phone number", "error");

        return false;

    }

    if (email != "" && !emailAddress.checkValidity()) {

        Swal.fire("Error", "Please enter a valid email", "error");

        return false;

    }

    return true;

}


// 9. Add New Contact

saveContactBtn.addEventListener("click", function() {

    if (validateForm() == false) {
        return;
    }

    var contact = {

        id: Date.now(),

        name: fullName.value.trim(),

        phone: phoneNumber.value.trim(),

        email: emailAddress.value.trim(),

        address: address.value.trim(),

        group: group.value || "other",

        notes: notes.value.trim(),

        favorite: isFavorite.checked,

        emergency: isEmergency.checked

    };

    contacts.push(contact);

    saveToLocalStorage();

    refreshContacts();

    clearForm();

    bootstrap.Modal.getInstance(modalElement).hide();

    Swal.fire(
        "Success!",
        "Contact added successfully",
        "success"
    );

});


// 10. Search Contacts

searchInput.addEventListener("input", function() {

    var searchValue = searchInput.value.toLowerCase().trim();

    var searchResults = [];

    for (var i = 0; i < contacts.length; i++) {

        var contact = contacts[i];

        if (
            contact.name.toLowerCase().includes(searchValue) ||

            contact.phone.toLowerCase().includes(searchValue) ||

            contact.email.toLowerCase().includes(searchValue)
        ) {

            searchResults.push(contact);

        }

    }

    displayContacts(searchResults);

});


// 11. Edit Contact

function editContact(id) {

    var contact = null;

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].id == id) {

            contact = contacts[i];

            break;

        }

    }

    if (contact == null) {
        return;
    }

    editId = id;

    fullName.value = contact.name;

    phoneNumber.value = contact.phone;

    emailAddress.value = contact.email;

    address.value = contact.address;

    group.value = contact.group;

    notes.value = contact.notes;

    isFavorite.checked = contact.favorite;

    isEmergency.checked = contact.emergency;

    saveContactBtn.classList.add("d-none");

    updateContactBtn.classList.remove("d-none");

    document.getElementById("addContactModalLabel").innerText =
        "Update Contact";

    var modal = new bootstrap.Modal(modalElement);

    modal.show();

}


// 12. Update Contact

updateContactBtn.addEventListener("click", function() {

    if (validateForm() == false) {
        return;
    }

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].id == editId) {

            contacts[i].name = fullName.value.trim();

            contacts[i].phone = phoneNumber.value.trim();

            contacts[i].email = emailAddress.value.trim();

            contacts[i].address = address.value.trim();

            contacts[i].group = group.value || "other";

            contacts[i].notes = notes.value.trim();

            contacts[i].favorite = isFavorite.checked;

            contacts[i].emergency = isEmergency.checked;

            break;

        }

    }

    saveToLocalStorage();

    refreshContacts();

    clearForm();

    bootstrap.Modal.getInstance(modalElement).hide();

    Swal.fire(
        "Updated!",
        "Contact updated successfully",
        "success"
    );

});


// 13. Delete Contact

function deleteContact(id) {

    Swal.fire({

        title: "Are you sure?",

        text: "You won't be able to undo this!",

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#3085d6",

        confirmButtonText: "Yes, delete it!"

    }).then(function(result) {

        if (result.isConfirmed) {

            for (var i = 0; i < contacts.length; i++) {

                if (contacts[i].id == id) {

                    contacts.splice(i, 1);

                    break;

                }

            }

            saveToLocalStorage();

            refreshContacts();

            Swal.fire(
                "Deleted!",
                "Contact has been deleted",
                "success"
            );

        }

    });

}


// 14. Favorite And Emergency Buttons

function toggleContact(id, type) {

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].id == id) {

            if (type == "favorite") {

                contacts[i].favorite = !contacts[i].favorite;

            }

            else if (type == "emergency") {

                contacts[i].emergency = !contacts[i].emergency;

            }

            break;

        }

    }

    saveToLocalStorage();

    refreshContacts();

}


// 15. Contact Action Buttons

rowData.addEventListener("click", function(event) {

    var button = event.target.closest("[data-action]");

    if (button == null) {
        return;
    }

    var id = Number(button.getAttribute("data-id"));

    var action = button.getAttribute("data-action");

    if (action == "edit") {

        editContact(id);

    }

    else if (action == "delete") {

        deleteContact(id);

    }

    else if (action == "favorite") {

        toggleContact(id, "favorite");

    }

    else if (action == "emergency") {

        toggleContact(id, "emergency");

    }

});


// 16. Add Contact Button

document.getElementById("addContactBtn").addEventListener("click", function() {

    clearForm();

});


// 17. Reset Form When Modal Closes

modalElement.addEventListener("hidden.bs.modal", function() {

    clearForm();

});


// 18. Start The Project

refreshContacts();
