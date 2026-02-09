'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AuthStyles from '../../assets/css/auth.module.css';
import FormInput from '../../components/FormInput';
import logo from '../../assets/images/logo.svg'
import bannerImg from '../../assets/images/auth/auth-banner.jpg'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Set focus to first input when component mounts
    const firstInput = document.getElementById('email');
    if (firstInput) {
      firstInput.focus();
    }
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));

    // Clear error when user starts typing
    if (errors[id]) {
      setErrors(prev => ({
        ...prev,
        [id]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      // Focus on first error field
      const firstErrorField = document.querySelector('[aria-invalid="true"]');
      if (firstErrorField) {
        firstErrorField.focus();
      }
      return;
    }

    setIsSubmitting(true);
    // Handle login logic here
    console.log('Login attempted with:', formData);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <>
      <section className={`${AuthStyles['auth-section']}`} role="main" id="main-content" aria-label="Authentication">
        <div className={`${AuthStyles['auth-row']}`}>
          <div className={`${AuthStyles['auth-content-col']}`}>
            <div className={`${AuthStyles['auth-card']}`}>
              <header className={`${AuthStyles['auth-top-card']}`}>
                <div className={AuthStyles['logo-div']}>
                  <Link className={AuthStyles['logo-link']} href="/" aria-label="Go to homepage">
                    <Image
                      className={AuthStyles.logo}
                      src={logo}
                      alt="Aline App logo"
                      width={154}
                      height={48}
                      priority
                    />
                  </Link>
                </div>

                <div>
                  <h1 className={`h2 ${AuthStyles['auth-title']}`}>Log In to Your Seller Dashboard</h1>
                  <p className={`${AuthStyles['auth-subtitle']}`}>Manage products, orders, and sales in one place.</p>
                </div>
              </header>

              <main className={`${AuthStyles['auth-middle-card']}`}>
                <form onSubmit={handleSubmit} noValidate>
                  <fieldset>
                    <legend className="sr-only">Login form</legend>
                    <div className='row'>
                      <div className='col-md-12'>
                        <FormInput
                          label="Email Address"
                          id="email"
                          type="email"
                          placeholder="Enter email address"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          ariaDescribedBy="email-help"
                          ariaInvalid={!!errors.email}
                          error={errors.email}
                        />
                      </div>

                      <div className='col-md-12'>
                        <FormInput
                          label="Password"
                          id="password"
                          type="password"
                          placeholder="Enter a password"
                          value={formData.password}
                          onChange={handleInputChange}
                          showPasswordToggle={true}
                          required
                          ariaDescribedBy="password-help"
                          ariaInvalid={!!errors.password}
                          error={errors.password}
                        />
                      </div>

                      <div className='col-md-12'>
                        <div className='d-flex justify-content-center'>
                          <Link href="/forgot-password" className='link-btn link-line'>Forgot Password?</Link>
                        </div>

                        <div className={`${AuthStyles['auth-btn-group']}`}>
                          <button
                            type="submit"
                            className="btn btn-primary w-100 btn-h48"
                            disabled={isSubmitting}
                            aria-describedby="submit-status"
                          >
                            {isSubmitting ? 'Signing in...' : 'Log In'}
                          </button>
                          {isSubmitting && (
                            <div id="submit-status" className="sr-only" aria-live="polite">
                              Please wait while we sign you in
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </fieldset>
                </form>
              </main>

              <footer>
                <nav className={`${AuthStyles['auth-bottom-card']}`} aria-label="Authentication navigation">
                  <p>
                    Don&apos;t have an account? <Link className='link-btn' href="/signup"> Sign Up</Link>
                  </p>
                </nav>
              </footer>
            </div>
          </div>

          <div className={`${AuthStyles['auth-image-col']}`} aria-hidden="true">
            <div className={`${AuthStyles['auth-image']}`}>
              <Image
                src={bannerImg}
                alt=""
                width={740}
                height={992}
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
