const form = document.getElementById('onboardingForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnSpinner = document.getElementById('btnSpinner');
const toast = document.getElementById('toast');

// --- 1. CLIENT-SIDE VALIDATION LOGIC ---
function validateClientForm() {
  clearAllErrors();
  let isValid = true;

  // Full Name
  const fullName = document.getElementById('fullName').value.trim();
  if (!fullName) {
    setError('fullName', 'Full name is required.');
    isValid = false;
  } else if (fullName.length < 3) {
    setError('fullName', 'Full name must be at least 3 characters.');
    isValid = false;
  }

  // Email
  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setError('email', 'Email address is required.');
    isValid = false;
  } else if (!emailRegex.test(email)) {
    setError('email', 'Please enter a valid email address.');
    isValid = false;
  }

  // Department
  const department = document.getElementById('department').value;
  if (!department) {
    setError('department', 'Please select a department.');
    isValid = false;
  }

  // Start Date
  const startDate = document.getElementById('startDate').value;
  if (!startDate) {
    setError('startDate', 'Start date is required.');
    isValid = false;
  } else {
    const selectedDate = new Date(startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      setError('startDate', 'Start date cannot be in the past.');
      isValid = false;
    }
  }

  // File Upload
  const avatarInput = document.getElementById('avatar');
  const file = avatarInput.files[0];
  if (!file) {
    setError('avatar', 'Profile picture is required.');
    isValid = false;
  } else {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('avatar', 'Only JPG, PNG, or WebP files are allowed.');
      isValid = false;
    } else if (file.size > 2 * 1024 * 1024) {
      setError('avatar', 'File size must be under 2MB.');
      isValid = false;
    }
  }

  // Bio
  const bio = document.getElementById('bio').value.trim();
  if (!bio) {
    setError('bio', 'Biography is required.');
    isValid = false;
  } else if (bio.length < 10) {
    setError('bio', 'Biography must be at least 10 characters.');
    isValid = false;
  }

  return isValid;
}

// Helper: Set Field Error
function setError(fieldId, message) {
  const inputEl = document.getElementById(fieldId);
  const errEl = document.getElementById(`err-${fieldId}`);
  if (inputEl) inputEl.classList.add('input-error');
  if (errEl) errEl.textContent = message;
}

// Helper: Clear All Errors
function clearAllErrors() {
  document.querySelectorAll('.error-text').forEach(el => el.textContent = '');
  document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
}

// Helper: Trigger Toast Banner
function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  setTimeout(() => {
    toast.className = 'toast hidden';
  }, 4000);
}

// --- 2. FORM SUBMISSION HANDLER ---
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Run Client-Side Checks
  if (!validateClientForm()) {
    showToast('Please fix highlighted form errors.', 'error');
    return;
  }

  // Set Loading UI State
  submitBtn.disabled = true;
  btnText.textContent = 'Submitting...';
  btnSpinner.classList.remove('hidden');

  // Build Multipart Form Data Payload
  const formData = new FormData(form);

  try {
    const response = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      body: formData
    });

    const result = await response.json();

    if (!response.ok) {
      // 3. SERVER-SIDE VALIDATION CATCH
      if (result.errors) {
        Object.keys(result.errors).forEach(key => {
          setError(key, result.errors[key]);
        });
      }
      throw new Error(result.message || 'Submission rejected by server.');
    }

    // Success Workflow
    showToast(result.message, 'success');
    form.reset();
    clearAllErrors();

  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    // Reset Loading UI State
    submitBtn.disabled = false;
    btnText.textContent = 'Submit Registration';
    btnSpinner.classList.add('hidden');
  }
});