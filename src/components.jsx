import React, { useState } from 'react';
import { accountRequest, formatPrice } from '../store.js';
import { useStoreData } from './hooks.js';

const primaryLinks = [
  ['index.html', 'Home'],
  ['products.html', 'Marketplace'],
  ['index.html#reviews', 'Reviews'],
  ['cart.html', 'Cart'],
  ['orders.html', 'Orders'],
];

async function loadAccount(signal) {
  try {
    return await accountRequest('me', { signal });
  } catch (error) {
    if (error.status === 401) return null;
    throw error;
  }
}

export function accountError(error) {
  return error.status ? error.message : 'Could not reach the account service. Try again.';
}

export function Navigation({ page }) {
  const { data: account, loading, setData } = useStoreData(loadAccount);
  const [signingOut, setSigningOut] = useState(false);
  const [notice, setNotice] = useState(null);

  async function signOut() {
    setSigningOut(true);
    setNotice(null);
    try {
      await accountRequest('logout', { method: 'POST', data: {} });
      setData(null);
      location.assign('index.html');
    } catch (error) {
      setNotice({ message: accountError(error), error: true });
    } finally {
      setSigningOut(false);
    }
  }

  return <>
    <nav className="site-navbar" aria-label="Store">
      <div className="container nav-shell">
        <a className="navbar-brand" href="index.html">
          <span className="brand-mark">L</span>LOOT<span className="brand-accent">IFY</span>
        </a>
        <div className="nav-links">
          {primaryLinks.map(([href, label]) => {
            const current = href === page || href === 'products.html' && page === 'product.html';
            return <a key={href} className={`nav-link${current ? ' active' : ''}`} aria-current={href === page ? 'page' : undefined} href={href}>{label}</a>;
          })}
          {account && <>
            <span className="nav-link ms-md-2">{account.username}</span>
            <button type="button" className="btn btn-darkline btn-sm ms-1" onClick={signOut} disabled={signingOut}>
              {signingOut ? 'Signing Out…' : 'Sign Out'}
            </button>
          </>}
          {!loading && !account && <>
            <a className="btn btn-darkline btn-sm ms-md-2" href="login.html">Login</a>
            <a className="btn btn-accent btn-sm ms-1" href="signup.html">Sign Up</a>
          </>}
        </div>
      </div>
    </nav>
    {notice && <div className="container py-2"><Notice {...notice} /></div>}
  </>;
}

export function PageHeader({ title, label, children }) {
  return <header className="page-header">
    <div className="container">
      {label && <div className="section-label mb-2">{label}</div>}
      <h1>{title}</h1>
      {children && <p className="section-copy mb-0">{children}</p>}
    </div>
  </header>;
}

export function Notice({ message, error = false }) {
  return <p className={`store-notice${error ? ' store-notice-error' : ''}`} role={error ? 'alert' : 'status'}>
    {message}
  </p>;
}

export function ProductArt({ product, image }) {
  if (!image) return <span className="game-code">{product.category}</span>;
  return <img className="game-logo" src={image} alt={`${product.game} logo`} />;
}

export function ProductCard({ product, art, onAdd, pendingId }) {
  return <div className="col-md-6 col-xl-4">
    <article className="game-card">
      <div className="game-card-top">
        <div>
          <div className="game-code">{art?.code || product.category}</div>
          <h3 className="mt-3">{product.game}</h3>
        </div>
        {art && <div className="game-logo-wrap"><ProductArt product={product} image={art.image} /></div>}
      </div>
      <div className="game-card-body">
        <span className="badge-custom">{art?.badge || product.category}</span>
        <div className="currency-name">{product.name}</div>
        <div className="currency-price">{formatPrice(product.price)}</div>
        <a href={`product.html?id=${product.id}`} className="btn btn-accent w-100">View Package</a>
        {onAdd && <button type="button" className="btn btn-darkline w-100 mt-2"
          onClick={() => onAdd(product, 1)} disabled={pendingId !== null}>
          {pendingId === product.id ? 'Adding…' : 'Add to Cart'}
        </button>}
      </div>
    </article>
  </div>;
}

function SummaryRow({ label, amount, total }) {
  return <div className={`summary-row${total ? ' summary-total' : ''}`}>
    <span>{label}</span><strong>{formatPrice(amount)}</strong>
  </div>;
}

export function CartSummary({ items, checkout = false, children }) {
  const subtotal = items?.reduce((sum, item) => sum + item.total, 0);
  const fee = items?.length ? 100 : 0;

  return <div className="summary-card">
    <h2 className="summary-title h5">{checkout ? 'Order Review' : 'Order Summary'}</h2>
    {items && <>
      {checkout && items.map(item => <SummaryRow key={item.productId} label={`${item.name} × ${item.quantity}`} amount={item.total} />)}
      <SummaryRow label={checkout && !items.length ? 'Your cart is empty' : 'Subtotal'} amount={subtotal} />
      <SummaryRow label="Service fee" amount={fee} />
      <SummaryRow label="Total" amount={subtotal + fee} total />
    </>}
    {children}
  </div>;
}

export function FormField({ label, name, values, setValues, options, ...attributes }) {
  const field = {
    id: name,
    name,
    value: values[name],
    onChange: event => {
      const value = event.target.value;
      setValues(current => ({ ...current, [name]: value }));
    },
    ...attributes,
  };

  return <>
    <label className="form-label" htmlFor={name}>{label}</label>
    {options
      ? <select className="form-select" {...field}>{options.map(option => <option key={option}>{option}</option>)}</select>
      : <input className="form-control" {...field} />}
  </>;
}
