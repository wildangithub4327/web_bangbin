
document.addEventListener("DOMContentLoaded", () => {
  let session;
  let partners;

  try {
    session = JSON.parse(localStorage.getItem("bangbinSession") || "null");
    partners = JSON.parse(localStorage.getItem("bangbinPartners") || "[]");
  } catch {
    window.location.replace("login.html");
    return;
  }

  // Hanya akun mitra yang boleh masuk ke halaman ini
  if (!session || session.role !== "partner") {
    window.location.replace("login.html");
    return;
  }

  const partner = partners.find(item => item.id === session.partnerId);

  if (!partner) {
    localStorage.removeItem("bangbinSession");
    alert("Data akun mitra tidak ditemukan. Silakan login kembali.");
    window.location.replace("login.html");
    return;
  }

  const firstLetter = (partner.orgName || "M").charAt(0).toUpperCase();

  // Bagian header
  document.getElementById("topbarName").textContent = partner.orgName || "-";
  document.getElementById("topbarAvatar").textContent = firstLetter;

  // Sapaan
  document.getElementById("welcomeName").textContent =
    partner.picName || partner.orgName || "Mitra";

  // Tanggal
  document.getElementById("currentDate").textContent =
    new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());

  // Ringkasan mitra
  document.getElementById("statOrganization").textContent =
    partner.orgName || "-";

  document.getElementById("statCategory").textContent =
    partner.category || "-";

  document.getElementById("statMembers").textContent =
    partner.members ? `${partner.members} orang` : "-";

  // Profil mitra
  document.getElementById("profileAvatar").textContent = firstLetter;
  document.getElementById("profileOrganization").textContent =
    partner.orgName || "-";

  document.getElementById("profileCategory").textContent =
    partner.category || "-";

  document.getElementById("profilePIC").textContent =
    partner.picName || "-";

  document.getElementById("profileEmail").textContent =
    partner.email || "-";

  document.getElementById("profileWhatsApp").textContent =
    partner.whatsapp || "-";

  document.getElementById("profileMembers").textContent =
    partner.members ? `${partner.members} orang` : "-";

  document.getElementById("profileAddress").textContent =
    [partner.address, partner.city].filter(Boolean).join(", ") || "-";

  // Logout
  document.getElementById("logoutButton").addEventListener("click", () => {
    if (!confirm("Apakah Anda yakin ingin keluar dari akun?")) return;

    localStorage.removeItem("bangbinSession");
    window.location.replace("login.html");
  });

  // Menu mobile
  const mobileMenu = document.getElementById("mobileMenu");
  const sidebar = document.getElementById("dashboardSidebar");

  mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });

  // Navigasi sidebar
  document.querySelectorAll(".sidebar-link").forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("show");

      document.querySelectorAll(".sidebar-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });
});
