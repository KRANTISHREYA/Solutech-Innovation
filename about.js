// ============ SET THIS TO YOUR GAS WEB APP URL ============
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxbU8PwXp5LQ7fb_5b2wM-ym28kjKM4SnDZdhkzT1Y-21M7R1Zvs267TO-ZlcDM7gKD_w/exec";

function toast(msg, ok = true) {
  alert((ok ? '✅ ' : '❌ ') + msg);
}

// ===== About form =====
const aboutForm = document.getElementById('aboutForm');
if (aboutForm) {
  aboutForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    formData.append("formType", "about"); // important for GAS

    fetch(WEB_APP_URL, {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(result => {
      if (result.ok) {
        toast('Thanks! Your message has been received.');
        this.reset();
      } else {
        toast(result.error || 'Something went wrong.', false);
      }
    })
    .catch(error => {
      toast('There was an error submitting the form.', false);
    });
  });
}
