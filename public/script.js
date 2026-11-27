const form = document.getElementById('profileForm');
const errorMsg = document.getElementById('errorMsg');
const imageFileInput = document.getElementById('imageFile');
const preview = document.getElementById('preview');

const profileCard = document.getElementById('profileCard');
const cardImage = document.getElementById('cardImage');
const cardName = document.getElementById('cardName');
const cardBio = document.getElementById('cardBio');
const newCardBtn = document.getElementById('newCardBtn');

let selectedImageBase64 = ''; // holds the picked image as base64 data-url

// Show a small preview as soon as user picks a file from device
imageFileInput.addEventListener('change', () => {
  const file = imageFileInput.files[0];
  if (!file) {
    selectedImageBase64 = '';
    preview.classList.add('hidden');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    selectedImageBase64 = reader.result; // e.g. "data:image/png;base64,...."
    preview.src = selectedImageBase64;
    preview.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

form.addEventListener('submit', async (e) => {
  e.preventDefault(); // stop normal page reload

  errorMsg.textContent = '';

  const name = document.getElementById('name').value;
  const bio = document.getElementById('bio').value;

  try {
    // send POST request to backend with the form data + base64 image
    const response = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        bio,
        imageData: selectedImageBase64
      })
    });

    const data = await response.json();

    if (!response.ok) {
      errorMsg.textContent = data.error || 'Something went wrong.';
      profileCard.classList.add('hidden');
      return;
    }

    // fill the ID card with the backend-processed data
    cardImage.src = data.imageData;
    cardName.textContent = data.name;
    cardBio.textContent = data.bio;

    // hide the form box completely, show only the ID card
    form.classList.add('hidden');
    profileCard.classList.remove('hidden');
    newCardBtn.classList.remove('hidden');

    // scroll to the card so the user sees the result immediately
    profileCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

  } catch (err) {
    errorMsg.textContent = 'Could not connect to server.';
    console.error(err);
  }
});

// "Create Another Card" button: reset everything and show the form again
newCardBtn.addEventListener('click', () => {
  form.reset();
  selectedImageBase64 = '';
  preview.classList.add('hidden');
  preview.src = '';

  profileCard.classList.add('hidden');
  newCardBtn.classList.add('hidden');
  form.classList.remove('hidden');
  errorMsg.textContent = '';

  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
