'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import AuthStyles from '../../assets/css/auth.module.css';
import { useRouter } from 'next/navigation';
import FormInput from '../../components/FormInput';
import logo from '../../assets/images/logo.svg'
import bannerImg from '../../assets/images/auth/auth-banner.jpg'

export default function ResetPasswordPage() {
    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    useEffect(() => {
        // Set focus to first input when component mounts
        const firstInput = document.getElementById('newPassword');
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

        if (!formData.newPassword) {
            newErrors.newPassword = 'Password is required';
        } else if (formData.newPassword.length < 8) {
            newErrors.newPassword = 'Password must be at least 8 characters long';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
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

        // Handle password reset logic here
        console.log('Password reset submitted:', formData);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            router.push('/login');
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
                                    <h1 className={`h2 ${AuthStyles['auth-title']}`}>Reset Password</h1>
                                    <p className={`${AuthStyles['auth-subtitle']}`}>Set a new password to regain access.</p>
                                </div>
                            </header>

                            <main className={`${AuthStyles['auth-middle-card']}`}>
                                <form onSubmit={handleSubmit} noValidate>
                                    <fieldset>
                                        <legend className="sr-only">Reset password form</legend>
                                        <div className='row'>
                                            <div className='col-md-12'>
                                                <FormInput
                                                    label="New Password"
                                                    type="password"
                                                    id="newPassword"
                                                    placeholder="Enter new password"
                                                    value={formData.newPassword}
                                                    onChange={handleInputChange}
                                                    required
                                                    ariaDescribedBy="new-password-help"
                                                    ariaInvalid={!!errors.newPassword}
                                                    error={errors.newPassword}
                                                    showPasswordToggle={true}
                                                />
                                            </div>

                                            <div className='col-md-12'>
                                                <FormInput
                                                    label="Confirm Password"
                                                    type="password"
                                                    id="confirmPassword"
                                                    placeholder="Enter confirm password"
                                                    value={formData.confirmPassword}
                                                    onChange={handleInputChange}
                                                    required
                                                    ariaDescribedBy="confirm-password-help"
                                                    ariaInvalid={!!errors.confirmPassword}
                                                    error={errors.confirmPassword}
                                                    showPasswordToggle={true}
                                                />
                                            </div>

                                            <div className='col-md-12'>
                                                <div className={`${AuthStyles['auth-btn-group']}`}>
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary w-100 btn-h48"
                                                        disabled={isSubmitting}
                                                        aria-describedby="submit-status"
                                                    >
                                                        {isSubmitting ? 'Resetting...' : 'Reset Password'}
                                                    </button>
                                                    {isSubmitting && (
                                                        <div id="submit-status" className="sr-only" aria-live="polite">
                                                            Please wait while we reset your password
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </fieldset>
                                </form>
                            </main>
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
