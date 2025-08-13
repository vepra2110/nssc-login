"use client";

import { useState } from "react";
import styles from "./register.module.css";
import Models from "./models";
import Starfield from "./starfield";
import InteractiveNebula from "./InteractiveNebula";
import { Canvas } from "@react-three/fiber";
import ProgressBar from "./ProgressBar";
import Rocket from "./rocket";

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    saId: "",
    collegeName: "",
    collegeCity: "",
    collegeState: "",
    rollNumber: "",
    level: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  const [launch, setLaunch] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLaunch(true);
    console.log(formData);
    alert("Form submitted!");
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <div className={styles.container}>
          <h1 className={styles.heading}>Register</h1>

          <ProgressBar step={step + 1} />

          <form onSubmit={handleSubmit}>
            {step === 0 && (
              <div className={styles.step}>
                <div className={styles.name}>
                  <div className={styles.nameBox}>
                    <label className={styles.fieldName}>First Name:</label>
                    <input
                      className={styles.fieldInput}
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className={styles.nameBox}>
                    <label className={styles.fieldName}>Last Name:</label>
                    <input
                      className={styles.fieldInput}
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <label className={styles.fieldName}>Date of Birth:</label>
                <input
                  className={styles.fieldInput}
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />

                <label className={styles.fieldName}>Gender:</label>
                <select
                  className={styles.fieldInput}
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            )}

            {step === 1 && (
              <div className={styles.step}>
                <label className={styles.fieldName}>Email ID:</label>
                <input
                  className={styles.fieldInput}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <label className={styles.fieldName}>Phone Number:</label>
                <input
                  className={styles.fieldInput}
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                <label className={styles.fieldName}>SA ID:</label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  name="saId"
                  value={formData.saId}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {step === 2 && (
              <div className={styles.step}>
                <label className={styles.fieldName}>College Name:</label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  name="collegeName"
                  value={formData.collegeName}
                  onChange={handleChange}
                  required
                />

                <label className={styles.fieldName}>College City:</label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  name="collegeCity"
                  value={formData.collegeCity}
                  onChange={handleChange}
                  required
                />

                <label className={styles.fieldName}>College State:</label>
                <input
                  className={styles.fieldInput}
                  type="text"
                  name="collegeState"
                  value={formData.collegeState}
                  onChange={handleChange}
                  required
                />

                <div className={styles.name}>
                  <div className={styles.nameBox}>
                    <label className={styles.fieldName}>Roll Number:</label>
                    <input
                      className={styles.fieldInput}
                      type="text"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className={styles.nameBox}>
                    <label className={styles.fieldName}>Level of Study:</label>
                    <select
                      className={styles.fieldInput}
                      name="level"
                      value={formData.level}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select</option>
                      <option value="High School">High School</option>
                      <option value="Undergraduate">Undergraduate</option>
                      <option value="Postgraduate">Postgraduate</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className={styles.step}>
                <label className={styles.fieldName}>Password:</label>
                <input
                  className={styles.fieldInput}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <label className={styles.fieldName}>Confirm Password:</label>
                <input
                  className={styles.fieldInput}
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <label className={styles.showPasswordSection}>
                  <input
                    className={styles.fieldInput}
                    type="checkbox"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                  />
                  <p className={styles.showPassword}></p>
                  Show Passwords
                </label>
              </div>
            )}

            <div className={styles.buttons}>
              {step > 0 && (
                <button
                  className={styles.button}
                  type="button"
                  onClick={prevStep}
                >
                  Back
                </button>
              )}
              {step < 3 && (
                <button
                  className={styles.button}
                  type="button"
                  onClick={nextStep}
                  id="next"
                >
                  Next
                </button>
              )}
              {step === 3 && (
                <button className={styles.button} type="submit">
                  Submit
                </button>
              )}
            </div>
          </form>
        </div>

        <div className={styles.modelContainer}>
          <Rocket step={step} launch={launch} />
        </div>

        <Starfield />

        {/* <div className={styles.modelContainer}>
        <Models/>  
        <InteractiveNebula />
      </div> */}
      </div>
    </>
  );
}
