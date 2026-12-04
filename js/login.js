
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const message = document.getElementById("loginStatus");
    const togglePassword = document.getElementById("togglePassword");
    const forgotPassword = document.getElementById("forgotPassword");

    if (!form || !emailInput || !passwordInput || !message) {
        console.error("Elemen login tidak ditemukan.");
        return;
    }

    function showMessage(text, success = false) {
        message.hidden = false;
        message.textContent = text;
        message.style.color = success ? "#087E45" : "#D93025";
    }

    // Tampilkan atau sembunyikan password
    if (togglePassword) {
        togglePassword.addEventListener("click", () => {
            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";
            togglePassword.textContent = isPassword ? "Sembunyikan" : "Lihat";
            togglePassword.setAttribute("aria-pressed", String(isPassword));
        });
    }

    // Proses login
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        message.hidden = true;

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (!email || !password) {
            showMessage("Email dan password wajib diisi.");
            return;
        }

        // LOGIN ADMIN
        if (
            email === "admin@gmail.com" &&
            password === "Bangbin1213"
        ) {
            localStorage.setItem("bangbinSession", JSON.stringify({
                role: "admin",
                email: "admin@gmail.com"
            }));

            showMessage("Login admin berhasil! Mengalihkan halaman...", true);

            window.location.href = "admin.html";
            return;
        }

        // LOGIN MITRA
        let partners = [];

        try {
            partners = JSON.parse(
                localStorage.getItem("bangbinPartners") || "[]"
            );
        } catch (error) {
            showMessage("Data akun tidak dapat dibaca.");
            console.error(error);
            return;
        }

        const partner = partners.find(item =>
            item.email === email && item.password === password
        );

        if (!partner) {
            showMessage("Email atau password tidak sesuai.");
            return;
        }

        localStorage.setItem("bangbinSession", JSON.stringify({
            role: "partner",
            partnerId: partner.id,
            email: partner.email
        }));

        showMessage("Login berhasil! Mengalihkan ke dashboard...", true);

        window.location.href = "dashboard-mitra.html";
    });

    // Lupa password
    if (forgotPassword) {
        forgotPassword.addEventListener("click", (event) => {
            event.preventDefault();
            showMessage("Silakan hubungi pengelola BangBin untuk bantuan reset password.");
        });
    }
});
