'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AuthStyles from '../../assets/css/auth.module.css';
import { useRouter } from 'next/navigation';
import FormInput from '../../components/FormInput';
import logo from '../../assets/images/logo.svg'
import bannerImg from '../../assets/images/auth/auth-banner.jpg'

export default function ForgotPasswordPage() {
  const [formData, setFormData] = useState({
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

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
    // Handle forgot password logic here
    console.log('Password reset requested for:', formData.email);

    // Simulate API call and redirect to reset-password page
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/reset-password');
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
                  <h1 className={`h2 ${AuthStyles['auth-title']}`}>Forgot Password?</h1>
                  <p className={`${AuthStyles['auth-subtitle']}`}>Enter your email to receive a verification link and reset your password securely.</p>
                </div>
              </header>

              <main className={`${AuthStyles['auth-middle-card']}`}>
                <div className={`${AuthStyles['auth-form']}`}>
                  <form onSubmit={handleSubmit} noValidate>
                    <fieldset>
                      <legend className="sr-only">Forgot password form</legend>
                      <div className={`${AuthStyles['form-group']}`}>
                        <FormInput
                          label="Email Address"
                          type="email"
                          id="email"
                          placeholder="Enter email address"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          ariaInvalid={!!errors.email}
                          error={errors.email}
                        />
                      </div>

                      <div className={`${AuthStyles['form-actions']}`}>
                        <button
                          type="submit"
                          className={`btn btn-primary w-100 ${AuthStyles['submit-button']}`}
                          disabled={isSubmitting}
                          aria-describedby="submit-status"
                        >
                          {isSubmitting ? 'Sending...' : 'Send Verification Link'}
                        </button>
                        {isSubmitting && (
                          <div id="submit-status" className="sr-only" aria-live="polite">
                            Please wait while we send reset link
                          </div>
                        )}
                      </div>
                    </fieldset>
                  </form>
                </div>
              </main>

              <footer>
                <nav className={`${AuthStyles['auth-bottom-card']}`} aria-label="Authentication navigation">
                  <Link className='link-btn' href="/login">
                    Back to Log In
                  </Link>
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
