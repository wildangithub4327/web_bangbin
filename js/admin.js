

document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("partnerTableBody");
    const searchInput = document.getElementById("searchPartner");
    const totalPartners = document.getElementById("totalPartners");
    const emptyState = document.getElementById("emptyState");

    const detailModal = document.getElementById("detailModal");
    const editModal = document.getElementById("editModal");
    const uploadInput = document.getElementById("documentUpload");

    // Data contoh jika belum ada mitra yang mendaftar
    const demoPartners = [
        {
            id: "DEMO-001",
            orgName: "SD Negeri 01 Depok",
            category: "Sekolah",
            address: "Depok",
            city: "Jawa Barat",
            picName: "Budi",
            email: "sdn01@example.com",
            whatsapp: "-",
            members: "120",
            pickup: "Senin & Kamis",
            pickupTime: "08.00 – 09.00",
            icon: "🏫"
        },
        {
            id: "DEMO-002",
            orgName: "SMP Bangsa",
            category: "Sekolah",
            address: "Depok",
            city: "Jawa Barat",
            picName: "Andi",
            email: "smpbangsa@example.com",
            whatsapp: "-",
            members: "90",
            pickup: "Selasa & Jumat",
            pickupTime: "09.30 – 10.30",
            icon: "🏫"
        },
        {
            id: "DEMO-003",
            orgName: "Kafe Hijau",
            category: "Kafe",
            address: "Depok",
            city: "Jawa Barat",
            picName: "Rina",
            email: "kafehijau@example.com",
            whatsapp: "-",
            members: "15",
            pickup: "Senin & Rabu",
            pickupTime: "13.00 – 14.00",
            icon: "🏪"
        },
        {
            id: "DEMO-004",
            orgName: "SMA Sejahtera",
            category: "Sekolah",
            address: "Depok",
            city: "Jawa Barat",
            picName: "Dewi",
            email: "smasejahtera@example.com",
            whatsapp: "-",
            members: "150",
            pickup: "Rabu & Jumat",
            pickupTime: "10.00 – 11.00",
            icon: "🏫"
        },
        {
            id: "DEMO-005",
            orgName: "Kantor BangBin",
            category: "Kantor",
            address: "Depok",
            city: "Jawa Barat",
            picName: "Erik",
            email: "kantor@example.com",
            whatsapp: "-",
            members: "20",
            pickup: "Kamis",
            pickupTime: "14.00 – 15.00",
            icon: "🏢"
        }
    ];

    let partners = [];

    try {
        const savedPartners = JSON.parse(
            localStorage.getItem("bangbinPartners") || "[]"
        );

        partners = Array.isArray(savedPartners) && savedPartners.length
            ? savedPartners
            : [...demoPartners];
    } catch (error) {
        partners = [...demoPartners];
        console.error("Gagal membaca data mitra:", error);
    }

    let selectedPartnerId = null;

    function savePartners() {
        const registeredPartners = partners.filter(
            partner => !String(partner.id).startsWith("DEMO-")
        );

        localStorage.setItem(
            "bangbinPartners",
            JSON.stringify(registeredPartners)
        );

        localStorage.setItem(
            "bangbinAdminDemoPartners",
            JSON.stringify(
                partners.filter(partner =>
                    String(partner.id).startsWith("DEMO-")
                )
            )
        );
    }

    function getPartnerIcon(category) {
        const type = (category || "").toLowerCase();

        if (type.includes("sekolah") || type.includes("pendidikan")) {
            return "🏫";
        }

        if (type.includes("kafe") || type.includes("usaha")) {
            return "🏪";
        }

        if (type.includes("kantor") || type.includes("perusahaan")) {
            return "🏢";
        }

        return "🏬";
    }

    function getAddress(partner) {
        return [
            partner.address,
            partner.city
        ].filter(Boolean).join(", ") || "-";
    }

    function renderPartners(keyword = "") {
        tableBody.innerHTML = "";

        const filteredPartners = partners.filter(partner => {
            const name = (partner.orgName || "").toLowerCase();
            const category = (partner.category || "").toLowerCase();

            return name.includes(keyword.toLowerCase()) ||
                category.includes(keyword.toLowerCase());
        });

        totalPartners.textContent = partners.length;

        emptyState.hidden = filteredPartners.length > 0;

        filteredPartners.forEach((partner, index) => {
            const row = document.createElement("tr");

            const icon = partner.icon || getPartnerIcon(partner.category);
            const pickup = partner.pickup || "Belum diatur";
            const pickupTime = partner.pickupTime || "Menunggu jadwal";

            row.innerHTML = `
                <td>${index + 1}</td>

                <td>
                    <div class="partner-name">
                        <span class="partner-emoji">${icon}</span>
                        <strong></strong>
                    </div>
                </td>

                <td>
                    <span class="category-badge"></span>
                </td>

                <td class="partner-address"></td>

                <td>
                    <div class="pickup-info">
                        <span class="pickup-icon">▦</span>
                        <div>
                            <strong></strong>
                            <span></span>
                        </div>
                    </div>
                </td>

                <td>
                    <div class="action-buttons">
                        <button class="action-button view-button" data-action="view">
                            ◉ Lihat
                        </button>

                        <button class="action-button upload-button" data-action="upload">
                            ⇧ Upload
                        </button>

                        <button class="action-button edit-button" data-action="edit">
                            ✎ Edit
                        </button>
                    </div>
                </td>
            `;

            row.querySelector(".partner-name strong").textContent =
                partner.orgName || "-";

            row.querySelector(".category-badge").textContent =
                partner.category || "-";

            row.querySelector(".partner-address").textContent =
                getAddress(partner);

            row.querySelector(".pickup-info strong").textContent = pickup;
            row.querySelector(".pickup-info span").textContent = pickupTime;

            row.querySelectorAll("[data-action]").forEach(button => {
                button.addEventListener("click", () => {
                    const action = button.dataset.action;

                    if (action === "view") {
                        showDetail(partner);
                    }

                    if (action === "edit") {
                        showEdit(partner);
                    }

                    if (action === "upload") {
                        selectedPartnerId = partner.id;
                        uploadInput.click();
                    }
                });
            });

            tableBody.appendChild(row);
        });
    }

    function showDetail(partner) {
        const fields = [
            ["Nama Mitra", partner.orgName],
            ["Jenis Mitra", partner.category],
            ["Alamat", getAddress(partner)],
            ["Penanggung Jawab", partner.picName],
            ["Email", partner.email],
            ["WhatsApp", partner.whatsapp],
            ["Jumlah Anggota", partner.members ? `${partner.members} orang` : "-"],
            ["Jadwal Pick Up", partner.pickup || "Belum diatur"],
            ["Waktu Pick Up", partner.pickupTime || "Belum diatur"]
        ];

        const content = document.getElementById("detailContent");
        content.innerHTML = "";

        fields.forEach(([label, value]) => {
            const row = document.createElement("div");
            row.className = "detail-row";

            const labelElement = document.createElement("span");
            labelElement.textContent = label;

            const valueElement = document.createElement("strong");
            valueElement.textContent = value || "-";

            row.append(labelElement, valueElement);
            content.appendChild(row);
        });

        detailModal.classList.add("show");
    }

    function showEdit(partner) {
        document.getElementById("editPartnerId").value = partner.id;
        document.getElementById("editName").value = partner.orgName || "";
        document.getElementById("editCategory").value = partner.category || "";
        document.getElementById("editAddress").value = partner.address || "";
        document.getElementById("editCity").value = partner.city || "";
        document.getElementById("editPIC").value = partner.picName || "";
        document.getElementById("editWhatsApp").value = partner.whatsapp || "";

        editModal.classList.add("show");
    }

    // Pencarian mitra
    searchInput.addEventListener("input", () => {
        renderPartners(searchInput.value.trim());
    });

    // Simpan perubahan data mitra
    document.getElementById("editPartnerForm").addEventListener("submit", event => {
        event.preventDefault();

        const id = document.getElementById("editPartnerId").value;
        const partner = partners.find(item => item.id === id);

        if (!partner) return;

        partner.orgName = document.getElementById("editName").value.trim();
        partner.category = document.getElementById("editCategory").value.trim();
        partner.address = document.getElementById("editAddress").value.trim();
        partner.city = document.getElementById("editCity").value.trim();
        partner.picName = document.getElementById("editPIC").value.trim();
        partner.whatsapp = document.getElementById("editWhatsApp").value.trim();

        savePartners();
        renderPartners(searchInput.value.trim());

        editModal.classList.remove("show");
        alert("Data mitra berhasil diperbarui.");
    });

    // Simulasi upload dokumen
    uploadInput.addEventListener("change", () => {
        const file = uploadInput.files[0];

        if (!file || !selectedPartnerId) return;

        const partner = partners.find(item => item.id === selectedPartnerId);

        if (!partner) return;

        if (!partner.uploadedDocuments) {
            partner.uploadedDocuments = [];
        }

        partner.uploadedDocuments.push({
            fileName: file.name,
            uploadedAt: new Date().toISOString()
        });

        savePartners();

        alert(
            `File "${file.name}" berhasil dipilih untuk ${partner.orgName}.\n\n` +
            "Catatan: prototype ini hanya menyimpan nama file, bukan mengunggah file ke server."
        );

        uploadInput.value = "";
        selectedPartnerId = null;
    });

    // Tutup modal
    document.querySelectorAll("[data-close-modal]").forEach(button => {
        button.addEventListener("click", () => {
            detailModal.classList.remove("show");
            editModal.classList.remove("show");
        });
    });

    [detailModal, editModal].forEach(modal => {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                modal.classList.remove("show");
            }
        });
    });

    // Sidebar submenu
    const contentToggle = document.getElementById("contentToggle");
    const contentSubmenu = document.getElementById("contentSubmenu");

    contentToggle.addEventListener("click", () => {
        contentSubmenu.classList.toggle("show");
    });

    // Navigasi sidebar
    document.querySelectorAll("[data-section]").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".sidebar-link").forEach(item => {
                item.classList.remove("active");
            });

            if (link.classList.contains("sidebar-link")) {
                link.classList.add("active");
            }

            const target = document.getElementById(link.dataset.section);

            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }

            document.getElementById("adminSidebar").classList.remove("show");
        });
    });

    // Menu mobile
    document.getElementById("mobileMenu").addEventListener("click", () => {
        document.getElementById("adminSidebar").classList.toggle("show");
    });

    // Logout
    document.getElementById("logoutButton").addEventListener("click", () => {
        const confirmed = confirm("Apakah Anda yakin ingin keluar dari panel admin?");

        if (!confirmed) return;

        localStorage.removeItem("bangbinSession");
        window.location.href = "login.html";
    });

    // Render awal
    renderPartners();

    // Memuat data demo yang pernah diedit
    try {
        const savedDemo = JSON.parse(
            localStorage.getItem("bangbinAdminDemoPartners") || "null"
        );

        if (Array.isArray(savedDemo) && savedDemo.length) {
            const registered = partners.filter(
                partner => !String(partner.id).startsWith("DEMO-")
            );

            partners = [...registered, ...savedDemo];
            renderPartners();
        }
    } catch (error) {
        console.error("Data demo tidak dapat dibaca:", error);
    }
});
