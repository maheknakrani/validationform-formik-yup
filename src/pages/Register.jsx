import React, { useState } from "react";
import { validateField, validateForm } from "../utils/validation";
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { registerSchema } from "../utils/validation";



function Register() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      cpassword: "",
    },
    validationSchema: registerSchema,

    onSubmit: (values) => {
      console.log("Register Data:", values);

      formik.resetForm();
    },
  });

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Register</h3>

        <form onSubmit={formik.handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              className={`form-control ${
                formik.values.name.length > 0 && formik.errors.name
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter name"
            />
            {formik.values.name.length > 0 && formik.errors.name && (
              <small className="text-danger">
                {formik.errors.name}
              </small>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="text"
              name="email"
              className={`form-control ${
                formik.values.email.length > 0 && formik.errors.email
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter email"
            />
            {formik.values.email.length > 0 && formik.errors.email && (
              <small className="text-danger">
                {formik.errors.email}
              </small>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${
                formik.values.password.length > 0 && formik.errors.password
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter password"
            />
            {formik.values.password.length > 0 && formik.errors.password && (
              <small className="text-danger">
                {formik.errors.password}
              </small>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="cpassword"
              className={`form-control ${
                formik.values.cpassword.length > 0 &&
                formik.errors.cpassword
                  ? "is-invalid"
                  : ""
              }`}
              value={formik.values.cpassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Confirm password"
            />
            {formik.values.cpassword.length > 0 &&
              formik.errors.cpassword && (
                <small className="text-danger">
                  {formik.errors.cpassword}
                </small>
              )}
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <span>Already have an account? </span>
          <Link to="/">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
