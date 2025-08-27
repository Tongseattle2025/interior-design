const formEl = document.getElementById('design-form');
const statusEl = document.getElementById('status');
const outputEl = document.getElementById('output');
const submitBtn = document.getElementById('generate');

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const file = document.getElementById('image').files[0];
  const style = document.getElementById('style').value;
  if (!file) {
    statusEl.textContent = 'Please choose an image.';
    return;
  }

  const formData = new FormData();
  formData.append('image', file);
  formData.append('style', style);

  submitBtn.disabled = true;
  statusEl.textContent = 'Generating... (this can take ~10-20s)';
  outputEl.style.display = 'none';

  try {
    const res = await fetch('/api/generate', { method: 'POST', body: formData });
    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg || 'Request failed');
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    outputEl.src = url;
    outputEl.style.display = 'block';
    statusEl.textContent = 'Done.';
  } catch (err) {
    statusEl.textContent = 'Error: ' + err.message;
  } finally {
    submitBtn.disabled = false;
  }
});


