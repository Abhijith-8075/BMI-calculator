 function calculateBMI() {
      const age = parseFloat(document.getElementById('age').value);
      const gender = document.getElementById('gender').value;
      const weight = parseFloat(document.getElementById('weight').value);
      const height = parseFloat(document.getElementById('height').value);
      const resultDiv = document.getElementById('result');
      const indicator = document.getElementById('bmiIndicator');

    
      if (!age || age <= 0 || !gender || !weight || weight <= 0 || !height || height <= 0) {
        resultDiv.innerText = "Please fill in all the details (age, gender, weight, and height).";
        resultDiv.className = 'result show';
        indicator.style.left = "0%"; 
        return;
      }

      const heightInMeters = height / 100;
      const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
      let category = '';
      let className = '';
      let message = '';

      if (bmi < 18.5) {
        category = 'Underweight';
        className = 'underweight';
        message = "You're a bit underweight. A balanced diet could help you gain healthy weight.";
      } else if (bmi < 25) {
        category = 'Normal weight';
        className = 'normal';
        message = "Great job! You're in the healthy weight range. Keep maintaining your lifestyle.";
      } else if (bmi < 30) {
        category = 'Overweight';
        className = 'overweight';
        message = "You're slightly above the normal range. Some regular exercise can help balance things.";
      } else {
        category = 'Obese';
        className = 'obese';
        message = "Your BMI is on the higher side. Consider consulting a doctor or nutritionist for guidance.";
      }

      resultDiv.innerHTML = `
         Hello ${gender === 'male' ? 'Sir' : 'Ma’am'}, your BMI is <b>${bmi}</b> (${category}).<br>
         ${message}
      `;
      resultDiv.className = `result show ${className}`;

      let bmiValue = Math.min(Math.max(bmi, 10), 40); 
      let position = ((bmiValue - 10) / (40 - 10)) * 100;
      indicator.style.left = position + "%";
    }

    function resetForm() {
      document.getElementById('age').value = '';
      document.getElementById('gender').value = '';
      document.getElementById('weight').value = '';
      document.getElementById('height').value = '';
      const resultDiv = document.getElementById('result');
      const indicator = document.getElementById('bmiIndicator');
      resultDiv.innerText = '';
      resultDiv.className = 'result';
      indicator.style.left = "0%";
    }