'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import AuthStyles from '../../assets/css/auth.module.css';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import FormInput from '../../components/FormInput';
import logo from '../../assets/images/logo.svg'
import bannerImg from '../../assets/images/auth/auth-banner.jpg'

export default function VerifyEmailPage() {
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [email] = useState('janecooper123@gmail.com');
  const [showEmailEdit, setShowEmailEdit] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Set focus to first input when component mounts
    const firstInput = document.getElementById('code-0');
    if (firstInput) {
      firstInput.focus();
    }
  }, []);

  const toggleEmailVisibility = () => {
    setShowEmailEdit(!showEmailEdit);
  };

  const handleCodeChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // Clear error when user starts typing
      if (errors.verificationCode) {
        setErrors(prev => ({
          ...prev,
          verificationCode: ''
        }));
      }

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        if (nextInput) {
          nextInput.focus();
        }
      }
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace to go to previous input
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);

    if (/^\d+$/.test(pastedData)) {
      const newCode = [...verificationCode];
      for (let i = 0; i < pastedData.length && i < 6; i++) {
        newCode[i] = pastedData[i];
      }
      setVerificationCode(newCode);

      // Focus next empty input or last one
      const nextEmptyIndex = newCode.findIndex((code, idx) => idx >= pastedData.length && !code);
      const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : 5;
      const nextInput = document.getElementById(`code-${focusIndex}`);
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const code = verificationCode.join('');

    if (!code || code.length !== 6) {
      newErrors.verificationCode = 'Please enter complete 6-digit verification code';
    } else if (!/^\d{6}$/.test(code)) {
      newErrors.verificationCode = 'Verification code must contain only numbers';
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
    const code = verificationCode.join('');

    // Handle verification logic here
    console.log('Verification code submitted:', code);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirect to dashboard or login
      router.push('/login');
    }, 2000);
  };

  const handleResendCode = () => {
    console.log('Resending verification code to:', email);
    // Implement resend logic here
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
                  <h1 className={`h2 ${AuthStyles['auth-title']}`}>Verify Your Email</h1>
                  <p className={`${AuthStyles['auth-subtitle']}`}>We&apos;ve sent a 6-digit verification code to your email address.</p>
                </div>
              </header>

              <main className={`${AuthStyles['auth-middle-card']}`}>
                <div className={`${AuthStyles.emailDisplay}`}>
                  <FormInput
                    label="Email Address"
                    type="email"
                    value={email}
                    readOnly={!showEmailEdit}
                    ariaLabel="Email address"
                    containerClassName="mb-0"
                  />
                  <button
                    type="button"
                    className={AuthStyles.editEmailBtn}
                    onClick={toggleEmailVisibility}
                    aria-label={showEmailEdit ? "Save email" : "Edit email"}
                  >
                    <i className={`icon-${showEmailEdit ? 'check' : 'edit'}`}></i>
                  </button>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <fieldset>
                    <legend className="sr-only">Email verification form</legend>
                    <div className='row'>
                      <div className='col-md-12'>
                        <label className="form-label">Enter Verification Code</label>
                        <div className={`${AuthStyles.verificationCodeInputs}`}>
                          {verificationCode.map((digit, index) => (
                            <input
                              key={index}
                              id={`code-${index}`}
                              type="text"
                              className={`${AuthStyles.codeInput} ${errors.verificationCode ? 'is-invalid' : ''}`}
                              value={digit}
                              onChange={(e) => handleCodeChange(index, e.target.value)}
                              onKeyDown={(e) => handleKeyDown(index, e)}
                              onPaste={index === 0 ? handlePaste : undefined}
                              maxLength={1}
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              aria-label={`Verification code digit ${index + 1}`}
                              aria-invalid={!!errors.verificationCode}
                            />
                          ))}
                        </div>
                        {errors.verificationCode && (
                          <div className="error-message" role="alert" aria-live="polite">
                            {errors.verificationCode}
                          </div>
                        )}
                      </div>

                      <div className='col-md-12'>
                        <div className={`${AuthStyles.authBtnGroup}`}>
                          <button
                            type="submit"
                            className="btn btn-primary w-100 btn-h48"
                            disabled={isSubmitting}
                            aria-describedby="submit-status"
                          >
                            {isSubmitting ? 'Verifying...' : 'Verify Email'}
                          </button>
                          {isSubmitting && (
                            <div id="submit-status" className="sr-only" aria-live="polite">
                              Please wait while we verify your email
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </fieldset>
                </form>

                <div className={`${AuthStyles.resendCodeSection}`}>
                  <p>
                    Didn&apos;t receive the code?
                    <button
                      type="button"
                      className={AuthStyles.linkBtn}
                      onClick={handleResendCode}
                    >
                      Resend Code
                    </button>
                  </p>
                </div>
              </main>

              <footer>
                <nav className={`${AuthStyles['auth-bottom-card']}`} aria-label="Authentication navigation">
                  <Link className='link-btn' href="/login"><i className='icon-circle-arrow-right' aria-hidden="true"></i> Back</Link>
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
