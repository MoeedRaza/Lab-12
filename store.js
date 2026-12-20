import axios from 'axios';

const storeHost = location.hostname === '127.0.0.1' ? '127.0.0.1' : 'localhost';
const api = axios.create({ baseURL: `http://${storeHost}:3000` });

export async function storeRequest(path, options = {}) {
  try {
    const response = await api.request({
      ...options,
      url: path,
      withCredentials: /^\/(auth|cart|orders)(\/|$)/.test(path),
    });
    return response.status === 204 ? undefined : response.data;
  } catch (error) {
    if (!axios.isAxiosError(error) || !error.response) throw error;
    const { data, status } = error.response;
    error.message = data?.error || (status === 429
      ? 'Too many attempts. Wait a minute and try again.'
      : `Store API returned ${status}`);
    throw error;
  }
}

export function accountRequest(action, options) {
  return storeRequest(`/auth/${action}`, options);
}

let cartSession;
export async function addCartItem(productId, quantity) {
  cartSession ??= storeRequest('/cart').catch(error => {
    cartSession = null;
    throw error;
  });

  await cartSession;
  return storeRequest('/cart', {
    method: 'POST',
    data: { productId, quantity },
  });
}

export function formatPrice(amount) {
  return `PKR ${amount.toLocaleString()}`;
}
