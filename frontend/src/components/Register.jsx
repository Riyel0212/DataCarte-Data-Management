import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const { register, isAuthenticated, error, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // Clear error when component mounts
    clearError();
  }, []); // Empty dependency array - only run once

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.firstName.trim()) {
      errors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      errors.lastName = "Last name is required";
    }

    if (!formData.username.trim()) {
      errors.username = "Username is required";
    } else if (formData.username.length < 3) {
      errors.username = "Username must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const { confirmPassword, ...registerData } = formData;
    const result = await register(registerData);

    if (result.success) {
      // User is automatically logged in after successful registration
      navigate("/", { replace: true });
    }

    setIsSubmitting(false);
  };

  const containerStyles = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
    boxSizing: "border-box",
  };

  const formContainerStyles = {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow:
      "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    width: "100%",
    maxWidth: "550px", // Increased max width to accommodate form
  };

  const titleStyles = {
    fontSize: "28px",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: "8px",
    color: "#1f2937",
  };

  const subtitleStyles = {
    textAlign: "center",
    color: "#6b7280",
    marginBottom: "32px",
  };

  const formStyles = {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  const rowStyles = {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap", // Allow wrapping on smaller screens
  };

  const inputGroupStyles = {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flex: "1",
    minWidth: "200px", // Prevent inputs from getting too small
  };

  const labelStyles = {
    fontSize: "14px",
    fontWeight: "500",
    color: "#374151",
  };

  const inputStyles = {
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "16px",
    transition: "border-color 0.2s, box-shadow 0.2s",
    outline: "none",
  };

  const inputErrorStyles = {
    ...inputStyles,
    borderColor: "#dc2626",
  };

  const inputFocusStyles = {
    borderColor: "#667eea",
    boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)",
  };

  const errorTextStyles = {
    color: "#dc2626",
    fontSize: "12px",
    marginTop: "4px",
  };

  const buttonStyles = {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: isSubmitting ? "not-allowed" : "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    opacity: isSubmitting ? 0.7 : 1,
  };

  const buttonHoverStyles = {
    transform: "translateY(-2px)",
    boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)",
  };

  const errorStyles = {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#dc2626",
    padding: "12px",
    borderRadius: "6px",
    fontSize: "14px",
    textAlign: "center",
  };

  const linkStyles = {
    textAlign: "center",
    marginTop: "24px",
    color: "#6b7280",
  };

  const linkAnchorStyles = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "500",
  };

  return (
    <div style={containerStyles}>
      <div style={formContainerStyles}>
        <div style={titleStyles}>Create Account</div>
        <div style={subtitleStyles}>Join us today</div>

        {error && <div style={errorStyles}>{error}</div>}

        <form onSubmit={handleSubmit} style={formStyles}>
          <div style={rowStyles}>
            <div style={inputGroupStyles}>
              <label htmlFor="firstName" style={labelStyles}>
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                style={
                  validationErrors.firstName ? inputErrorStyles : inputStyles
                }
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
                onBlur={(e) =>
                  Object.assign(
                    e.target.style,
                    validationErrors.firstName ? inputErrorStyles : inputStyles
                  )
                }
                required
                disabled={isSubmitting}
              />
              {validationErrors.firstName && (
                <span style={errorTextStyles}>
                  {validationErrors.firstName}
                </span>
              )}
            </div>

            <div style={inputGroupStyles}>
              <label htmlFor="lastName" style={labelStyles}>
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                style={
                  validationErrors.lastName ? inputErrorStyles : inputStyles
                }
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
                onBlur={(e) =>
                  Object.assign(
                    e.target.style,
                    validationErrors.lastName ? inputErrorStyles : inputStyles
                  )
                }
                required
                disabled={isSubmitting}
              />
              {validationErrors.lastName && (
                <span style={errorTextStyles}>{validationErrors.lastName}</span>
              )}
            </div>
          </div>

          <div style={inputGroupStyles}>
            <label htmlFor="username" style={labelStyles}>
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              style={validationErrors.username ? inputErrorStyles : inputStyles}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
              onBlur={(e) =>
                Object.assign(
                  e.target.style,
                  validationErrors.username ? inputErrorStyles : inputStyles
                )
              }
              required
              disabled={isSubmitting}
            />
            {validationErrors.username && (
              <span style={errorTextStyles}>{validationErrors.username}</span>
            )}
          </div>

          <div style={inputGroupStyles}>
            <label htmlFor="email" style={labelStyles}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={validationErrors.email ? inputErrorStyles : inputStyles}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
              onBlur={(e) =>
                Object.assign(
                  e.target.style,
                  validationErrors.email ? inputErrorStyles : inputStyles
                )
              }
              required
              disabled={isSubmitting}
            />
            {validationErrors.email && (
              <span style={errorTextStyles}>{validationErrors.email}</span>
            )}
          </div>

          <div style={inputGroupStyles}>
            <label htmlFor="password" style={labelStyles}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={validationErrors.password ? inputErrorStyles : inputStyles}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
              onBlur={(e) =>
                Object.assign(
                  e.target.style,
                  validationErrors.password ? inputErrorStyles : inputStyles
                )
              }
              required
              disabled={isSubmitting}
            />
            {validationErrors.password && (
              <span style={errorTextStyles}>{validationErrors.password}</span>
            )}
          </div>

          <div style={inputGroupStyles}>
            <label htmlFor="confirmPassword" style={labelStyles}>
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={
                validationErrors.confirmPassword
                  ? inputErrorStyles
                  : inputStyles
              }
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyles)}
              onBlur={(e) =>
                Object.assign(
                  e.target.style,
                  validationErrors.confirmPassword
                    ? inputErrorStyles
                    : inputStyles
                )
              }
              required
              disabled={isSubmitting}
            />
            {validationErrors.confirmPassword && (
              <span style={errorTextStyles}>
                {validationErrors.confirmPassword}
              </span>
            )}
          </div>

          <button
            type="submit"
            style={buttonStyles}
            onMouseEnter={(e) =>
              !isSubmitting && Object.assign(e.target.style, buttonHoverStyles)
            }
            onMouseLeave={(e) => Object.assign(e.target.style, buttonStyles)}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div style={linkStyles}>
          Already have an account?{" "}
          <Link to="/login" style={linkAnchorStyles}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
