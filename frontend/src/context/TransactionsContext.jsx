// src/context/TransactionsContext.jsx
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import { transactionService } from "../services/api";
import { useAuth } from "./AuthContext";

// Reducer
const transactionsReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        transactions: action.payload,
        filteredTransactions: action.payload,
        error: null,
      };

    case "FETCH_FAILURE":
      return { ...state, loading: false, error: action.payload };

    case "SET_FILTERS": {
      const newFilters = { ...state.filters, ...action.payload };
      let filtered = [...state.transactions];

      // Apply month filter if provided
      if (newFilters.month !== undefined && newFilters.month !== null) {
        filtered = filtered.filter(
          (t) => t.month === newFilters.month
        );
      }

      // Apply category filter if provided
      if (newFilters.category) {
        filtered = filtered.filter(
          (t) => t.category === newFilters.category
        );
      }

      // Apply search filter if provided
      if (newFilters.search) {
        const s = newFilters.search.toLowerCase();
        filtered = filtered.filter(
          (t) =>
            t.text.toLowerCase().includes(s) ||
            t.category.toLowerCase().includes(s)
        );
      }

      return { ...state, filters: newFilters, filteredTransactions: filtered };
    }

    case "CLEAR_FILTERS":
      return {
        ...state,
        filters: { month: null, category: null, search: '' },
        filteredTransactions: [...state.transactions],
      };

    case "REFRESH_START":
      return { ...state, refreshing: true };

    case "REFRESH_COMPLETE":
      return { ...state, refreshing: false };

    default:
      return state;
  }
};

// Initial State
const initialState = {
  transactions: [],
  filteredTransactions: [],
  loading: false,
  refreshing: false,
  error: null,
  filters: { month: null, category: null, search: "" },
};

const TransactionsContext = createContext();

export const TransactionsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(transactionsReducer, initialState);
  const { isAuthenticated, token } = useAuth();

  // ---------------------------
  // FETCH TRANSACTIONS (stable)
  // ---------------------------
  const fetchTransactions = useCallback(async () => {
    dispatch({ type: "FETCH_START" });

    try {
      const response = await transactionService.getAllTransactions();
      if (response.success) {
        dispatch({
          type: "FETCH_SUCCESS",
          payload: response.transactions,
        });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || "Failed to fetch transactions";
      dispatch({ type: "FETCH_FAILURE", payload: msg });
    }
  }, []); // stable, no deps

  // Run fetch on auth
  useEffect(() => {
    if (isAuthenticated && token) {
      fetchTransactions();
    }
  }, [isAuthenticated, token, fetchTransactions]);

  // ---------------------------------
  // REFRESH TRANSACTIONS (stable call)
  // ---------------------------------
  const refreshTransactions = useCallback(async () => {
    dispatch({ type: "REFRESH_START" });

    try {
      const response = await transactionService.getAllTransactions();
      if (response.success) {
        dispatch({
          type: "FETCH_SUCCESS",
          payload: response.transactions,
        });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Failed to refresh transactions";
      dispatch({ type: "FETCH_FAILURE", payload: msg });
    } finally {
      dispatch({ type: "REFRESH_COMPLETE" });
    }
  }, []);

  // Filters
  const setFilters = useCallback((filters) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  const clearFilters = useCallback(() => {
    dispatch({ type: "CLEAR_FILTERS" });
  }, []);

  // Category Totals
  const getCategoryTotals = useCallback(() => {
    const map = {};
    state.filteredTransactions.forEach((t) => {
      if (t.crdr === "DR") {
        if (!map[t.category]) {
          map[t.category] = {
            total: 0,
            count: 0,
            transactions: [],
          };
        }
        map[t.category].total += t.amount;
        map[t.category].count += 1;
        map[t.category].transactions.push(t);
      }
    });
    return map;
  }, [state.filteredTransactions]);

  // Monthly Spending
  const getMonthlySpending = useCallback(() => {
    const data = {};
    state.transactions.forEach((t) => {
      if (t.crdr === "DR") {
        if (!data[t.month]) data[t.month] = 0;
        data[t.month] += t.amount;
      }
    });

    return Object.entries(data).map(([month, amount]) => ({
      month,
      amount: amount / 100,
    }));
  }, [state.transactions]);

  return (
    <TransactionsContext.Provider
      value={{
        ...state,
        fetchTransactions,
        refreshTransactions,
        setFilters,
        clearFilters,
        getCategoryTotals,
        getMonthlySpending,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionsContext);
  if (!context) {
    throw new Error(
      "useTransactions must be used within a TransactionsProvider"
    );
  }
  return context;
};
