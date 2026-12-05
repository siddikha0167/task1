
const API = "http://localhost:8080/api/construction-materials";

const form = document.getElementById("materialForm");
const table = document.getElementById("materialTable");

// GET ALL MATERIALS
async function getMaterials() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to retrieve materials");
        }

        const materials = await response.json();

        displayMaterials(materials);
        updateDashboard(materials);

    } catch (error) {
        alert("Error: " + error.message);
    }
}

// DISPLAY MATERIALS
function displayMaterials(materials) {

    table.innerHTML = "";

    if (!materials.length) {
        table.innerHTML =
            `<tr><td colspan="9">No materials found</td></tr>`;
        return;
    }

    materials.forEach(mat => {

        const row = document.createElement("tr");

        const values = [
            mat.materialId,
            mat.materialName,
            mat.materialCategory,
            mat.brand,
            mat.unitOfMeasurement,
            mat.pricePerUnit,
            mat.availableStock,
            mat.manufacturingDate || "-"
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value ?? "-";
            row.appendChild(td);
        });

        const action = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.onclick = () => editMaterial(mat.materialId);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => deleteMaterial(mat.materialId);

        action.append(editBtn, deleteBtn);
        row.appendChild(action);

        table.appendChild(row);
    });
}

// DASHBOARD
function updateDashboard(materials) {

    document.getElementById("totalMaterials").textContent =
        materials.length;

    const stock = materials.reduce(
        (sum, mat) => sum + (Number(mat.availableStock) || 0), 0
    );

    document.getElementById("totalStock").textContent = stock;

    const categories = new Set(
        materials.map(mat => mat.materialCategory)
    );

    document.getElementById("totalCategories").textContent =
        categories.size;
}

// ADD AND UPDATE MATERIAL
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("materialId").value;

    const material = {
        materialName: document.getElementById("materialName").value,
        materialCategory: document.getElementById("materialCategory").value,
        brand: document.getElementById("brand").value,
        unitOfMeasurement: document.getElementById("unitOfMeasurement").value,
        pricePerUnit: Number(document.getElementById("pricePerUnit").value),
        availableStock: Number(document.getElementById("availableStock").value),
        manufacturingDate: document.getElementById("manufacturingDate").value
    };

    try {

        const response = await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(material)
        });

        if (!response.ok) {
            const message = await response.text();
            throw new Error(message || "Request failed");
        }

        alert(id ? "Material updated successfully!" :
                     "Material added successfully!");

        resetForm();
        getMaterials();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

// GET MATERIAL BY ID
async function getMaterialById() {

    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please enter Material ID");
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Material not found");
        }

        const material = await response.json();

        displayMaterials([material]);

    } catch (error) {
        alert(error.message);
    }
}

// EDIT MATERIAL
async function editMaterial(id) {

    try {

        const response = await fetch(`${API}/${id}`);

        if (!response.ok) {
            throw new Error("Material not found");
        }

        const mat = await response.json();

        document.getElementById("materialId").value = mat.materialId;
        document.getElementById("materialName").value = mat.materialName;
        document.getElementById("materialCategory").value = mat.materialCategory;
        document.getElementById("brand").value = mat.brand;
        document.getElementById("unitOfMeasurement").value = mat.unitOfMeasurement;
        document.getElementById("pricePerUnit").value = mat.pricePerUnit;
        document.getElementById("availableStock").value = mat.availableStock;
        document.getElementById("manufacturingDate").value =
            mat.manufacturingDate || "";

        document.getElementById("formTitle").textContent =
            "Update Construction Material";

        document.getElementById("submitBtn").textContent =
            "Update Material";

        document.getElementById("add").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        alert(error.message);
    }
}

// DELETE MATERIAL
async function deleteMaterial(id) {

    if (!confirm("Are you sure you want to delete this material?")) {
        return;
    }

    try {

        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete material");
        }

        alert("Material deleted successfully!");

        getMaterials();

    } catch (error) {
        alert(error.message);
    }
}

// RESET FORM
function resetForm() {

    form.reset();

    document.getElementById("materialId").value = "";

    document.getElementById("formTitle").textContent =
        "Add Construction Material";

    document.getElementById("submitBtn").textContent =
        "Add Material";
}

// LOAD MATERIALS WHEN PAGE OPENS
getMaterials();
