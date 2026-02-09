'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AuthStyles from '../../assets/css/auth.module.css';
import { useRouter } from 'next/navigation';
import FormInput from '../../components/FormInput';
import logo from '../../assets/images/logo.svg'
import bannerImg from '../../assets/images/auth/auth-banner.jpg'

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Set focus to first input when component mounts
    const firstInput = document.getElementById('full_name');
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

  const handleTermsChange = (e) => {
    setTermsAccepted(e.target.checked);
    if (errors.terms) {
      setErrors(prev => ({
        ...prev,
        terms: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (!formData.confirm_password) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    if (!termsAccepted) {
      newErrors.terms = 'You must accept the terms and conditions';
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

    // Handle signup logic here
    console.log('Signup attempted with:', formData);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirect to login or dashboard
      setTimeout(() => {
        router.push('/login');
      }, 2000);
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
                  <h1 className={`h2 ${AuthStyles['auth-title']}`}>Create Your Seller Account</h1>
                  <p className={`${AuthStyles['auth-subtitle']}`}>Join Aline to list your products, manage orders, and grow your business.</p>
                </div>
              </header>

              <main className={`${AuthStyles['auth-middle-card']}`}>
                <form onSubmit={handleSubmit} noValidate>
                  <fieldset>
                    <legend className="sr-only">Sign up form</legend>
                    <div className='row'>
                      <div className='col-md-12'>
                        <FormInput
                          label="Full Name"
                          type="text"
                          id="full_name"
                          placeholder="Enter full name"
                          value={formData.full_name}
                          onChange={handleInputChange}
                          required
                          ariaDescribedBy="full_name-help"
                          ariaInvalid={!!errors.full_name}
                          error={errors.full_name}
                        />
                      </div>

                      <div className='col-md-12'>
                        <FormInput
                          label="Email Address"
                          type="email"
                          id="email"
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
                          type="password"
                          id="password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={handleInputChange}
                          required
                          ariaDescribedBy="password-help"
                          ariaInvalid={!!errors.password}
                          error={errors.password}
                          showPasswordToggle={true}
                        />
                      </div>

                      <div className='col-md-12'>
                        <FormInput
                          label="Confirm Password"
                          type="password"
                          id="confirm_password"
                          placeholder="Confirm your password"
                          value={formData.confirm_password}
                          onChange={handleInputChange}
                          required
                          ariaDescribedBy="confirm_password-help"
                          ariaInvalid={!!errors.confirm_password}
                          error={errors.confirm_password}
                          showPasswordToggle={true}
                        />
                      </div>

                      <div className='col-md-12'>
                        <div className="form-group">
                          <label className="checkbox-label">
                            <input
                              type="checkbox"
                              id="terms"
                              checked={termsAccepted}
                              onChange={handleTermsChange}
                              aria-invalid={!!errors.terms}
                              className='d-none'
                            />
                            <span className='txt-checkbox-span'>
                              I agree to Aline’s <Link href="/terms" className='link-btn'>Terms & Conditions</Link> and <Link href="/privacy" className='link-btn'>Privacy Policy</Link>
                            </span>
                          </label>
                          {errors.terms && (
                            <div className="error-message" role="alert" aria-live="polite">
                              {errors.terms}
                            </div>
                          )}
                        </div>



                        <div className={`${AuthStyles.authBtnGroup}`}>
                          <button
                            type="submit"
                            className="btn btn-primary w-100 btn-h48"
                            disabled={isSubmitting}
                            aria-describedby="submit-status"
                          >
                            {isSubmitting ? 'Creating Account...' : 'Get Started'}
                          </button>
                          {isSubmitting && (
                            <div id="submit-status" className="sr-only" aria-live="polite">
                              Please wait while we create your account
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
                    Already have an account? <Link className='link-btn' href="/login">Log In</Link>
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
