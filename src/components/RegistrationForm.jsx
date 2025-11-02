import React, { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    rePassword: "",
    birthPlace: "",
    birthDate: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (name, value) => {
    let message = "";

    switch (name) {
      case "username":
        if (!value) message = "Username tidak boleh kosong";
        else if (value.length < 5) message = "Minimal 5 karakter";
        else if (!/^[A-Za-z\s]+$/.test(value))
          message = "Hanya boleh huruf dan spasi";
        break;
      case "email":
        if (!value) message = "Email wajib diisi";
        else if (!/\S+@\S+\.\S+/.test(value))
          message = "Format email tidak valid";
        break;
      case "password":
        if (!value) message = "Password wajib diisi";
        else if (
          value.length < 8 ||
          !/[A-Z]/.test(value) ||
          !/[a-z]/.test(value) ||
          !/[0-9]/.test(value) ||
          !/[!@#$%^&*]/.test(value)
        )
          message =
            "Minimal 8 karakter (huruf besar, kecil, angka, dan simbol)";
        break;
      case "rePassword":
        if (value !== formData.password)
          message = "Re-Password harus sama dengan Password";
        break;
      case "birthPlace":
        if (!value) message = "Tempat lahir wajib diisi";
        break;
      case "birthDate":
        if (!value) message = "Tanggal lahir wajib diisi";
        break;
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validate(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      validate(key, formData[key]);
      if (!formData[key]) newErrors[key] = "Wajib diisi";
    });

    if (Object.values(newErrors).some((msg) => msg !== "")) {
      setErrors(newErrors);
      setSubmitted(false);
    } else {
      setErrors({});
      setSubmitted(true);
    }
  };

  const handleClear = () => {
    setFormData({
      username: "",
      email: "",
      password: "",
      rePassword: "",
      birthPlace: "",
      birthDate: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="card p-4 shadow-lg">
      <div className="card-header bg-primary text-white text-center fs-5 fw-bold">
        Registration
      </div>

      <div className="row mt-3">
        {/* Form Input */}
        <div className="col-md-6">
          <h5 className="text-center mb-3">Registration Form</h5>
          <form onSubmit={handleSubmit}>
            {[
              {
                name: "username",
                label: "Username",
                type: "text",
                icon: "bi-person",
              },
              {
                name: "email",
                label: "Email",
                type: "email",
                icon: "bi-envelope",
              },
              {
                name: "password",
                label: "Password",
                type: "password",
                icon: "bi-lock",
              },
              {
                name: "rePassword",
                label: "Re-Password",
                type: "password",
                icon: "bi-lock",
              },
              {
                name: "birthPlace",
                label: "Tempat Lahir",
                type: "text",
                icon: "bi-geo-alt",
              },
              {
                name: "birthDate",
                label: "Tanggal Lahir",
                type: "date",
                icon: "bi-calendar",
              },
            ].map(({ name, label, type, icon }) => (
              <div className="mb-3" key={name}>
                <label className="form-label">{label}</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className={`bi ${icon}`}></i>
                  </span>
                  <input
                    type={type}
                    name={name}
                    className={`form-control ${
                      errors[name] ? "is-invalid" : ""
                    }`}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                  {errors[name] && (
                    <div className="invalid-feedback">{errors[name]}</div>
                  )}
                </div>
              </div>
            ))}

            <div className="d-grid">
              <button type="submit" className="btn btn-primary">
                Register
              </button>
            </div>

            {submitted && (
              <div className="alert alert-success mt-3 mb-0 text-center">
                Registration Successful!
              </div>
            )}
          </form>
        </div>

        {/* Submitted Data */}
        <div className="col-md-6 mt-4 mt-md-0">
          <h5 className="text-center mb-3">Submitted Data</h5>
          <ul className="list-group">
            <li className="list-group-item">
              <strong>Username:</strong>{" "}
              {formData.username || "Not submitted yet"}
            </li>
            <li className="list-group-item">
              <strong>Email:</strong> {formData.email || "Not submitted yet"}
            </li>
            <li className="list-group-item">
              <strong>Password:</strong>{" "}
              {formData.password ? "********" : "Not submitted yet"}
            </li>
            <li className="list-group-item">
              <strong>Re-Password:</strong>{" "}
              {formData.rePassword ? "********" : "Not submitted yet"}
            </li>
            <li className="list-group-item">
              <strong>Tempat Lahir:</strong>{" "}
              {formData.birthPlace || "Not submitted yet"}
            </li>
            <li className="list-group-item">
              <strong>Tanggal Lahir:</strong>{" "}
              {formData.birthDate || "Not submitted yet"}
            </li>
          </ul>

          <button
            className="btn btn-danger w-100 mt-3"
            onClick={handleClear}
            type="button"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
