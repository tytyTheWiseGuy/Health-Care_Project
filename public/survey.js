document.getElementById('surveyForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  const data = {
    fullName: formData.get('fullName'),
    age: formData.get('age'),
    sex: formData.get('sex'),
    pregnant: formData.get('pregnant'),
    visit: formData.getAll('visit')
  };

  try {
    const res = await fetch('/submit-survey', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    if (result.success) {
      alert('Survey submitted successfully!');
      form.reset();
    } else {
      alert('Failed to submit survey.');
    }
  } catch (err) {
    console.error('Error submitting survey:', err);
    alert('There was an error submitting the form.');
  }
});
