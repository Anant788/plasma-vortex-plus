export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_AUTH_LOGIN: () => API_BASE_URL + "/api/auth/login",
  GET_DASHBOARD_OVERVIEW: () => API_BASE_URL + "/api/dashboard/overview",
  GET_ANALYTICS: () => API_BASE_URL + "/api/analytics",
  GET_TRANSACTIONS: () => API_BASE_URL + "/api/transactions",
  GET_TRANSACTIONS_ID: (id) => API_BASE_URL + "/api/transactions/" + id + "",
  GET_ACCOUNTS: () => API_BASE_URL + "/api/accounts",
  GET_ACCOUNTS_ID: (id) => API_BASE_URL + "/api/accounts/" + id + "",
  GET_CARDS: () => API_BASE_URL + "/api/cards",
  GET_CARDS_ID_ACTIVITY: (id) => API_BASE_URL + "/api/cards/" + id + "/activity",
  POST_CARDS_ID_FREEZE: (id) => API_BASE_URL + "/api/cards/" + id + "/freeze",
  GET_PAYMENTS: () => API_BASE_URL + "/api/payments",
  POST_PAYMENTS_SEND: () => API_BASE_URL + "/api/payments/send",
  GET_INVESTMENTS: () => API_BASE_URL + "/api/investments",
  GET_SETTINGS: () => API_BASE_URL + "/api/settings",
  PUT_SETTINGS: () => API_BASE_URL + "/api/settings"
};
