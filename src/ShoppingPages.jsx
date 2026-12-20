import React, { useState } from 'react';
import { formatPrice, storeRequest } from '../store.js';
import { CartSummary, FormField, Notice, PageHeader } from './components.jsx';
import { useStoreData } from './hooks.js';

const loadCart = signal => storeRequest('/cart', { signal });
const loadOrders = signal => storeRequest('/orders', { signal });

function CartRow({ item, disabled, onSave }) {
  const [quantity, setQuantity] = useState(String(item.quantity));

  async function saveQuantity(event) {
    const input = event.currentTarget;
    if (!input.reportValidity()) return;

    const updatedQuantity = input.valueAsNumber;
    if (updatedQuantity === item.quantity) {
      setQuantity(String(item.quantity));
      return;
    }

    if (!await onSave(item.productId, updatedQuantity)) setQuantity(String(item.quantity));
  }

  return <tr>
    <td className="ps-4"><strong>{item.name}</strong><div className="section-copy small">{item.game}</div></td>
    <td>{formatPrice(item.price)}</td>
    <td>
      <input className="form-control form-control-sm cart-quantity" type="number" min="1" max="2147483647" required
        aria-label={`Quantity for ${item.name}`} value={quantity} disabled={disabled}
        onChange={event => setQuantity(event.target.value)} onBlur={saveQuantity}
        onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }} />
    </td>
    <td>{formatPrice(item.total)}</td>
    <td>
      <button className="btn btn-darkline btn-sm" type="button" aria-label={`Remove ${item.name}`}
        disabled={disabled} onClick={() => onSave(item.productId, null)}>Remove</button>
    </td>
  </tr>;
}

export function CartPage() {
  const { data: items, loading, error, setData } = useStoreData(loadCart);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  async function saveItem(productId, quantity) {
    if (saving) return false;
    setSaving(true);
    setNotice(null);
    try {
      const updatedCart = await storeRequest(`/cart/${productId}`, quantity === null
        ? { method: 'DELETE' }
        : { method: 'PUT', data: { quantity } });
      setData(updatedCart);
      return true;
    } catch (error) {
      setNotice({ message: error.status ? error.message : 'Could not update your cart.', error: true });
      return false;
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeader title="Shopping Cart" label="Your Order">Review quantities and pricing before checkout.</PageHeader>
    <main className="section-block">
      <div className="container">
        {loading && <p className="section-copy" role="status">Loading your cart…</p>}
        {error && <Notice error message="Could not load your cart. Refresh to try again." />}
        {notice && <Notice {...notice} />}
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="checkout-card p-0 overflow-hidden">
              {items && <div className="table-responsive">
                <table className="table cart-table mb-0">
                  <thead>
                    <tr><th className="ps-4">Product</th><th>Price</th><th>Qty</th><th>Total</th><th /></tr>
                  </thead>
                  <tbody>
                    {items.map(item => <CartRow key={`${item.productId}:${item.quantity}`} item={item} disabled={saving} onSave={saveItem} />)}
                    {!items.length && <tr><td colSpan={5} className="p-4 text-center">Your cart is empty. Browse the marketplace to add products.</td></tr>}
                  </tbody>
                </table>
              </div>}
              <div className="p-4"><a className="btn btn-darkline" href="products.html">Continue Shopping</a></div>
            </div>
          </div>
          <div className="col-lg-4">
            <CartSummary items={items}>
              {items?.length > 0 && (saving
                ? <button className="btn btn-accent w-100 mt-3" type="button" disabled>Saving Cart…</button>
                : <a href="checkout.html" className="btn btn-accent w-100 mt-3">Proceed to Checkout</a>)}
            </CartSummary>
          </div>
        </div>
      </div>
    </main>
  </>;
}

const initialCustomer = {
  firstName: '', lastName: '', email: '', lootifyUsername: '', platform: 'PC', region: 'Asia', gameAccountId: '',
};

export function CheckoutPage() {
  const { data: items, loading, error, setData } = useStoreData(loadCart);
  const [customer, setCustomer] = useState(initialCustomer);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const fields = { values: customer, setValues: setCustomer };

  async function submit(event) {
    event.preventDefault();
    if (saving || !items?.length) return;
    setSaving(true);
    setNotice(null);
    try {
      const order = await storeRequest('/orders', {
        method: 'POST',
        data: { customer },
      });
      setCustomer(initialCustomer);
      setData([]);
      setNotice({ message: `Order #${order.orderNumber} submitted successfully.` });
    } catch (error) {
      setNotice({ message: error.status ? error.message : 'Could not submit the order. Check Orders before trying again.', error: true });
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeader title="Checkout" label="Final Step">Review the order and enter the required delivery information.</PageHeader>
    <main className="section-block">
      <div className="container">
        {loading && <p className="section-copy" role="status">Loading your order summary…</p>}
        {error && <Notice error message="Could not load your order summary. Refresh to try again." />}
        {notice && <Notice {...notice} />}
        <form method="post" onSubmit={submit}>
          <div className="row g-4">
            <div className="col-lg-8">
              <fieldset className="checkout-card" disabled={saving}>
                <h2 className="h5 fw-bold mb-4">Contact Information</h2>
                <div className="row g-3">
                  <div className="col-md-6"><FormField {...fields} label="First name" name="firstName" autoComplete="given-name" maxLength={100} required /></div>
                  <div className="col-md-6"><FormField {...fields} label="Last name" name="lastName" autoComplete="family-name" maxLength={100} required /></div>
                  <div className="col-md-6"><FormField {...fields} label="Email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
                  <div className="col-md-6"><FormField {...fields} label="Lootify username" name="lootifyUsername" autoComplete="username" maxLength={100} required /></div>
                </div>
                <hr className="checkout-divider my-4" />
                <h2 className="h5 fw-bold mb-4">Game Account</h2>
                <div className="row g-3">
                  <div className="col-md-6"><FormField {...fields} label="Platform" name="platform" options={['PC', 'PlayStation', 'Xbox']} /></div>
                  <div className="col-md-6"><FormField {...fields} label="Region" name="region" options={['Asia', 'Middle East', 'Europe', 'North America']} /></div>
                  <div className="col-12"><FormField {...fields} label="Public game account ID" name="gameAccountId" maxLength={128} placeholder="Do not enter your password" /></div>
                </div>
              </fieldset>
            </div>
            <div className="col-lg-4">
              <CartSummary items={items} checkout>
                <button className="btn btn-accent w-100 mt-3" type="submit" disabled={saving || !items?.length}>
                  {saving ? 'Submitting…' : 'Submit Order'}
                </button>
                <a className="btn btn-darkline w-100 mt-2" href="cart.html">Edit Cart</a>
              </CartSummary>
            </div>
          </div>
        </form>
      </div>
    </main>
  </>;
}

function OrderCard({ order }) {
  return <div className="col-lg-6">
    <article className="summary-card h-100">
      <h2 className="summary-title h5">Order #{order.orderNumber}</h2>
      <p className="section-copy">{order.status} · {new Date(order.createdAt).toLocaleDateString()}</p>
      <ul>{order.items.map(item => <li key={item.productId}>{item.name} × {item.quantity}</li>)}</ul>
      <p className="summary-total mb-0">Total {formatPrice(order.total)}</p>
    </article>
  </div>;
}

export function OrdersPage() {
  const { data: orders, loading, error } = useStoreData(loadOrders);

  return <>
    <PageHeader title="Order History" />
    <main className="section-block">
      <div className="container">
        {loading && <p className="section-copy" role="status">Loading your orders…</p>}
        {error && <Notice error message="Could not load your orders. Refresh to try again." />}
        {orders && !orders.length && <p className="section-copy" role="status">You have no orders in this session.</p>}
        <div className="row g-4">{orders?.map(order => <OrderCard key={order.id} order={order} />)}</div>
      </div>
    </main>
  </>;
}
