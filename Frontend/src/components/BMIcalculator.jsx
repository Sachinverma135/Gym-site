import { Weight } from 'lucide-react';
import React, { useState } from 'react';
import {toast} from 'react-toastify';


const BMIcalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setbmi] = useState("");

  const CalculatorBMI = (e) =>{
   e.preventDefault();

   if(!height || !weight || !gender){
    toast.error("Please enter valid height, weight and gender.");
    return;
   }
   const heightInMeters = height/ 100;
   const bmiValue = (weight/ (heightInMeters * heightInMeters)).toFixed(2);
   setbmi(bmiValue);

   if(bmiValue < 18.5){
    toast.warning("You are underweight. consider seeking advice from a health provider")
   }
   else if(bmiValue >= 18.5 && bmiValue < 24.9){
    toast.success("You are normal weight. keep maintaing a healthy lifestyle.")
   }
   else if(bmiValue >= 25 && bmiValue < 29.9){
    toast.warning("You are overweight.consider seeking advice from a health provider ")
   }
   else{
    toast.error("you are in the obese range.It is recommended to seek advice from a healthcare specialist..")
   }
  }
  return (
    <section className="bmi">
      <h1>BMI Calculator</h1>
      <div className="container">
        <div className="wrapper">
          <form onSubmit={CalculatorBMI}>
            <div>
              <label htmlFor="">Height (cm)</label>
              <input 
              type="number" 
              value={height}
              onChange={(e)=> setHeight(e.target.value)} 
              required/>
            </div>
            <div>
              <label >Weight (kg)</label>
              <input 
              type="number" 
              value={weight} 
              onChange={(e)=> setWeight(e.target.value)} 
              required/>
            </div>
            <div>
              <label htmlFor="">Gender (cm)</label>
              <select value={gender} onChange={(e)=> setGender(e.target.value)}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <button type="submit">Calculator BMI</button>
          </form>
        </div>
        <div className="wrapper">
          <img src="/gym/bmi.jpg" alt="" />
        </div>
      </div>
    </section>
  )
}

export default BMIcalculator
