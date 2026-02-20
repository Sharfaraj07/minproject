import React, { useState, useEffect } from 'react';
import { Header } from './components/ExpenseTracker/Header';
import { BalanceCard } from './components/ExpenseTracker/BalanceCard';
import { BudgetWidget } from './components/ExpenseTracker/BudgetWidget';
import { AddTransaction } from './components/ExpenseTracker/AddTransaction';
import { TransactionList } from './components/ExpenseTracker/TransactionList';
import { CategorySummary } from './components/ExpenseTracker/CategorySummary';
import { SignUp } from './components/ExpenseTracker/SignUp';
import { Login } from './components/ExpenseTracker/Login';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // Simple Router State

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expense_tracker_bento');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: 1, text: 'Initial Funding', amount: 5000, type: 'income', date: new Date().toLocaleDateString() },
      { id: 2, text: 'Design Assets', amount: 150, type: 'expense', category: 'Other', date: new Date().toLocaleDateString() },
      { id: 3, text: 'Client Dinner', amount: 120, type: 'expense', category: 'Food', date: new Date().toLocaleDateString() },
    ];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // PRO FEATURE
  const [monthlyBudget] = useState(2000); // Feature: Static/State budget goal
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('expense_tracker_bento', JSON.stringify(transactions));
  }, [transactions]);

  // Derived State
  const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const editingTransaction = transactions.find(t => t.id === editingId);

  const addOrUpdateTransaction = (transactionData) => {
    if (editingTransaction) {
      setTransactions(transactions.map(t => t.id === editingId ? transactionData : t));
    } else {
      setTransactions([transactionData, ...transactions]);
    }
    setEditingId(null);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const startEdit = (id) => setEditingId(id);
  const clearEdit = () => setEditingId(null);

  // PRO FEATURE: Export CSV
  const exportToCSV = () => {
    const headers = ['ID', 'Date', 'Type', 'Category', 'Description', 'Amount'];
    const rows = transactions.map(t =>
      [t.id, `"${t.date}"`, t.type, `"${t.category || ''}"`, `"${t.text}"`, t.amount].join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'prime_expenses_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderCurrentView = () => {
    if (currentView === 'signup') {
      return <SignUp setCurrentView={setCurrentView} />;
    }
    if (currentView === 'login') {
      return <Login setCurrentView={setCurrentView} />;
    }
    return (
      <div className="dashboard-grid">
        <BalanceCard income={income} expense={expense} />
        <BudgetWidget expenses={expense} monthlyBudget={monthlyBudget} />
        <CategorySummary transactions={transactions} />
        <AddTransaction
          addOrUpdateTransaction={addOrUpdateTransaction}
          editingTransaction={editingTransaction}
          deleteTransaction={deleteTransaction}
          clearEdit={clearEdit}
        />
        <TransactionList
          transactions={transactions}
          onEdit={startEdit}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onExport={exportToCSV}
        />
      </div>
    );
  };

  return (
    <div className="app-container">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      {renderCurrentView()}
    </div>
  );
}

export default App;