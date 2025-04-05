class Survey {
    constructor(title, questions, onSubmitCallback = null) {
      this.title = title;
      this.questions = questions;
      this.onSubmitCallback = onSubmitCallback;
    }
  
    render(containerId) {
      const container = document.getElementById(containerId);
      container.innerHTML = `<h2>${this.title}</h2>`;
  
      const form = document.createElement('form');
      form.id = 'surveyForm';
  
      this.questions.forEach((q) => {
        const wrapper = document.createElement('div');
  
        const label = document.createElement('label');
        label.textContent = q.text;
        wrapper.appendChild(label);
  
        if (q.type === 'text') {
          const input = document.createElement('input');
          input.type = 'text';
          input.name = q.name;
          input.required = q.required || false;
          wrapper.appendChild(input);
        }
  
        if (q.type === 'radio' || q.type === 'checkbox') {
          q.options.forEach(opt => {
            const optWrapper = document.createElement('div');
            const input = document.createElement('input');
            input.type = q.type;
            input.name = q.type === 'checkbox' ? q.name + '[]' : q.name;
            input.value = opt;
            optWrapper.appendChild(input);
            optWrapper.appendChild(document.createTextNode(' ' + opt));
            wrapper.appendChild(optWrapper);
          });
        }
  
        form.appendChild(wrapper);
      });
  
      const errorMsg = document.createElement('p');
      errorMsg.id = 'formError';
      errorMsg.style.color = 'red';
      form.appendChild(errorMsg);
  
      const submit = document.createElement('button');
      submit.type = 'submit';
      submit.textContent = 'Submit';
      form.appendChild(submit);
  
      container.appendChild(form);
  
      form.addEventListener('submit', this.handleSubmit.bind(this));
    }
  
    handleSubmit(e) {
      e.preventDefault();
      const form = e.target;
      const formData = new FormData(form);
      const results = {};
      const errorBox = document.getElementById('formError');
      errorBox.textContent = '';
  
      for (let question of this.questions) {
        const name = question.name;
        const isRequired = question.required || false;
  
        if (question.type === 'text' && isRequired) {
          const value = formData.get(name);
          if (!value || value.trim() === '') {
            errorBox.textContent = `Please fill out: ${question.text}`;
            return;
          }
          results[name] = value.trim();
        }
  
        if (question.type === 'radio' && isRequired) {
          const value = formData.get(name);
          if (!value) {
            errorBox.textContent = `Please select one option for: ${question.text}`;
            return;
          }
          results[name] = value;
        }
  
        if (question.type === 'checkbox') {
          const values = formData.getAll(name + '[]');
          if (isRequired && values.length === 0) {
            errorBox.textContent = `Please select at least one option for: ${question.text}`;
            return;
          }
          if (values.length > 0) {
            results[name] = values;
          }
        }
      }
  
      if (this.onSubmitCallback) {
        this.onSubmitCallback(results);
      }
  
      form.reset();
    }
  }
  
  // Base survey that everyone takes
  const baseSurvey = new Survey('Basic Information Survey', [
    { name: 'fullName', text: 'Please write your first and last name. You may leave this blank if you wish to stay anonymous.', type: 'text', required: false },
    { name: 'age', text: 'How old are you?', type: 'text', required: false },
    { name: 'sex', text: 'What is your sex?', type: 'radio', options: ['Male', 'Female', 'Other'], required: true }
  ], handleBaseSurveySubmit);
  
  // Role-specific surveys
  const patientSurvey = new Survey('Patient Feedback Survey', [
    { name: 'pregnant', text: 'Are you currently pregnant?', type: 'radio', options: ['Yes', 'No'], required: true },
    { name: 'visit', text: 'What service/care are you seeking for this visit?', type: 'checkbox', options: ['General treatment', 'Emergency', 'Mother and child', 'Vaccination', 'Checkup', 'Other'], required: true }

  ], handleFinalSubmit);

  
  // Store answers
  let surveyResults = {};
  
  function handleBaseSurveySubmit(baseData) {
    surveyResults = { ...baseData };
    loadRoleSurvey();
  }
  
  function loadRoleSurvey() {
    if (currentUserRole === 'patient') {
      patientSurvey.render('surveyContainer');
    } else if (currentUserRole === 'employee') {
      employeeSurvey.render('surveyContainer');
    } else {
      document.getElementById('surveyContainer').innerHTML = `<p>No role-specific survey available.</p>`;
    }
  }
  
  function handleFinalSubmit(roleData) {
    const fullData = { ...surveyResults, ...roleData };
    alert("All Survey Results:\n\n" + JSON.stringify(fullData, null, 2));
  }
  
  window.addEventListener('DOMContentLoaded', () => {
    baseSurvey.render('surveyContainer');
  });
  