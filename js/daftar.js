
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registerForm");

    if (!form) return;

    // Membuat popup notifikasi
    function showSuccessPopup() {
        const overlay = document.createElement("div");
        overlay.className = "register-popup-overlay";

        overlay.innerHTML = `
            <div class="register-popup">
                <div class="register-popup-icon">✓</div>

                <h2>Pendaftaran Berhasil!</h2>

                <p>
                    Akun mitra BangBin berhasil dibuat.
                    Silakan login menggunakan email dan password
                    yang telah didaftarkan.
                </p>

                <button type="button" id="continueLogin">
                    Lanjut ke Login
                </button>
            </div>
        `;

        document.body.appendChild(overlay);

        document.getElementById("continueLogin").addEventListener("click", () => {
            window.location.href = "login.html";
        });
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const data = new FormData(form);

        const email = (data.get("email") || "").trim().toLowerCase();
        const password = data.get("password") || "";

        if (!email || !password) {
            alert("Email dan password wajib diisi.");
            return;
        }

        let partners = [];

        try {
            partners = JSON.parse(
                localStorage.getItem("bangbinPartners") || "[]"
            );
        } catch {
            alert("Data akun tidak dapat dibaca. Silakan muat ulang halaman.");
            return;
        }

        if (partners.some(partner => partner.email === email)) {
            alert("Email sudah terdaftar. Gunakan email lain.");
            return;
        }

        partners.push({
            id: "MITRA-" + Date.now(),
            orgName: (data.get("orgName") || "").trim(),
            category: data.get("partnerCategory"),
            address: (data.get("address") || "").trim(),
            city: (data.get("city") || "").trim(),
            members: data.get("members"),
            waste: data.getAll("waste"),
            picName: (data.get("picName") || "").trim(),
            whatsapp: (data.get("whatsapp") || "").trim(),
            email,
            password,
            registeredAt: new Date().toISOString()
        });

        localStorage.setItem(
            "bangbinPartners",
            JSON.stringify(partners)
        );

        showSuccessPopup();
    });
});
