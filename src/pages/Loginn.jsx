import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { loginSchema } from "../utils/validation";



function Loginn() {

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,

    onSubmit: (values,{ setSubmitting,resetForm }) => {
      console.log("Form Data:", values);
      setTimeout(() => {
        resetForm();
        setSubmitting(false); 
      }, 1000);
    },
  });

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Login</h3>

        <form onSubmit={formik.handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="text"
              name="email"
              className={`form-control ${formik.touched.email && formik.errors.email
                ? "is-invalid"
                : ""
                }`}
              value={formik.values.email}
              onChange={formik.handleChange}
              placeholder="Enter email"
            />

            {/* {(formik.touched.email || formik.values.email.length > 0) 
                 && formik.errors.email && (
                 <small className="text-danger">
                 {formik.errors.email}
                 </small>
            )} */}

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
              className={`form-control ${formik.touched.password && formik.errors.password
                ? "is-invalid"
                : ""
                }`}
              value={formik.values.password}
              onChange={formik.handleChange}
              placeholder="Enter password"
            />

            {/* {formik.touched.password && formik.errors.password && (
              <small className="invalid-feedback">
                {formik.errors.password}
              </small>
            )} */}

            {formik.values.password.length > 0 && formik.errors.password && (
              <small className="text-danger">
                {formik.errors.password}
              </small>
            )}

          </div>

          {/* <button type="submit" className="btn btn-primary w-100">
            Login
          </button> */}
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="text-center mt-3">
          <span>Don't have an account? </span>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}

export default Loginn;
