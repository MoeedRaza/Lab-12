import React, { useState } from 'react';
import { accountRequest } from '../store.js';
import { accountError, FormField, Notice } from './components.jsx';

const initialValues = { username: '', email: '', password: '', confirmPassword: '' };

export default function AccountPage({ signup = false }) {
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const fields = { values, setValues };

  async function submit(event) {
    event.preventDefault();
    if (saving) return;

    const { username, email, password, confirmPassword } = values;
    if (signup && password !== confirmPassword) {
      setFeedback('Passwords do not match.');
      return;
    }

    setFeedback('');
    setSaving(true);
    try {
      await accountRequest(signup ? 'signup' : 'login', {
        method: 'POST',
        data: signup ? { username, email, password } : { username, password },
      });
      location.assign('index.html');
    } catch (error) {
      setFeedback(accountError(error));
      setSaving(false);
    }
  }

  return <main className="auth-page">
    <div className="container">
      <div className="auth-card">
        <div className="section-label mb-2">{signup ? 'Create Account' : 'Player Account'}</div>
        <h1>{signup ? 'Join Lootify.' : 'Welcome back.'}</h1>
        <p className="auth-note mb-4">{signup ? 'Create your marketplace account.' : 'Login to continue to Lootify.'}</p>
        <form method="post" onSubmit={submit}>
          <fieldset disabled={saving}>
            {signup && <div className="mb-3">
              <FormField {...fields} label="Email address" name="email" type="email" autoComplete="email"
                maxLength={254} placeholder="player@example.com" required />
            </div>}
            <div className="mb-3">
              <FormField {...fields} label="Username" name="username" autoComplete="username"
                minLength={signup ? 3 : undefined} maxLength={32}
                placeholder={signup ? 'Choose a username' : 'Enter your username'} required />
            </div>
            <div className={signup ? 'mb-3' : 'mb-4'}>
              <FormField {...fields} label="Password" name="password" type="password"
                autoComplete={signup ? 'new-password' : 'current-password'} minLength={signup ? 12 : undefined}
                maxLength={128} placeholder={signup ? 'At least 12 characters' : 'Enter your password'} required />
            </div>
            {signup && <div className="mb-4">
              <FormField {...fields} label="Confirm password" name="confirmPassword" type="password"
                autoComplete="new-password" maxLength={128} placeholder="Repeat your password" required />
            </div>}
            {feedback && <Notice message={feedback} error />}
            <button className="btn btn-accent w-100" type="submit">
              {saving ? 'Submitting…' : signup ? 'Create Account' : 'Login'}
            </button>
          </fieldset>
        </form>
        <div className="text-center mt-4 auth-note">
          {signup ? 'Already registered? ' : 'New to Lootify? '}
          <a className="auth-link" href={signup ? 'login.html' : 'signup.html'}>{signup ? 'Login' : 'Create an account'}</a>
        </div>
      </div>
    </div>
  </main>;
}
