import { useState } from "react";
import './BMICalculator.css';

function BMICalculator() {

  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [message, setMessage] = useState('');
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {

    let bmiValue = 0;

    if (weight && height) {

      const heightInMeters = height / 100;

      bmiValue = weight / (heightInMeters * heightInMeters);

      setBmi(bmiValue.toFixed(2));
    }

    let bmiCategory;

    const numAge = parseInt(age);
    // foe age < 18
    if (numAge >= 1 && numAge < 18) {
      if (bmiValue < 15) {
        bmiCategory = "Under Weight";
      } else if (bmiValue >= 15 && bmiValue < 22) {
        bmiCategory = "Normal Weight";
      } else if (bmiValue >= 22 && bmiValue < 25) {
        bmiCategory = "Over Weight";
      } else {
        bmiCategory = "Obese";
      }

    } //for age >= 65 && < 110 (oldAge)
    else if (numAge >= 65 && numAge < 110) {
      if (bmiValue < 22) {
        bmiCategory = "Under Weight";
      } else if (bmiValue >= 22 && bmiValue < 27) {
        bmiCategory = "Normal weight";
      } else if (bmiValue >= 27 && bmiValue < 30) {
        bmiCategory = "Over Weight";
      } else {
        bmiCategory = "Obese";
      }

    } // for age > 18 to < 65 (young and standard (middleAge))
    else if (numAge >= 18 && numAge < 65) {
      if (bmiValue < 18.5) {
        bmiCategory = "Under Weight";
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        bmiCategory = "Normal Weight";
      }
      else if (bmiValue >= 25 && bmiValue < 30) {
        bmiCategory = "Over Weight";
      } else {
        bmiCategory = "Obese";
      }

    } // invalid age
    else {
      bmiCategory = "Enter valid age !!!"
    }

    setMessage(bmiCategory);

    setHeight('');
    setAge('');
    setWeight('');

  }

  function handleOnKeyDown(e) {
    if (e.key === "Enter") {
      calculateBMI();
    }
  }

  return (
    <div className="bmi-container">
      <h2>BMI Calculator</h2>

      <label>Age (yr's): </label>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter your age:"

      />

      <label >Weight (kg): </label>
      <input
        type="number"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        placeholder="Enter Weight.."
      />

      <label>Height (cm):</label>
      <input
        type="number"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        placeholder="Enter your height.."
        onKeyDown={handleOnKeyDown}

      />

      <button onClick={calculateBMI} >Calculate BMI</button>

      <div className="result-box">
        {bmi !== null && (
          <div>
            <h2>Your BMI : {bmi}</h2>
          </div>
        )}

        {message && (
          <div >
            <h3>Status: {message}</h3>
          </div>
        )}
      </div>



    </div>
  );

}

export default BMICalculator;