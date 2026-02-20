import React, { useState, useEffect } from 'react';

export const AddTransaction = ({ addOrUpdateTransaction, editingTransaction, deleteTransaction, clearEdit }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('Food');
    const [date, setDate] = useState('');

    useEffect(() => {
        if (editingTransaction) {
            setText(editingTransaction.text);
            setAmount(editingTransaction.amount);
            setType(editingTransaction.type);
            setCategory(editingTransaction.category || (editingTransaction.type === 'expense' ? 'Food' : 'Salary'));
            setDate(editingTransaction.date || '');
        } else {
            handleClear();
        }
    }, [editingTransaction]);

    const handleClear = () => {
        setText('');
        setAmount('');
        setType('expense');
        setCategory('Food');
        setDate('');
        if (clearEdit) clearEdit();
    };

    const handleTypeChange = (newType) => {
        setType(newType);
        setCategory(newType === 'expense' ? 'Food' : 'Salary');
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (!text || !amount) return;

        const transactionData = {
            id: editingTransaction ? editingTransaction.id : Math.floor(Math.random() * 100000000),
            text,
            amount: +amount,
            type,
            category,
            date: date || new Date().toLocaleDateString()
        };

        addOrUpdateTransaction(transactionData);
        handleClear();
    };

    // Advanced Feature: Quick Actions
    const handleQuickAdd = (qText, qAmount, qCat, qType) => {
        addOrUpdateTransaction({
            id: Math.floor(Math.random() * 100000000),
            text: qText,
            amount: qAmount,
            type: qType,
            category: qCat,
            date: new Date().toLocaleDateString()
        });
    };

    return (
        <div className="bento-box bento-form">
            <h3 className="form-title">
                {editingTransaction ? 'Update Transaction' : 'Record Transaction'}
            </h3>

            <div className="type-toggle">
                <button
                    type="button"
                    className={`toggle-btn income ${type === 'income' ? 'active' : ''}`}
                    onClick={() => handleTypeChange('income')}
                >
                    Income
                </button>
                <button
                    type="button"
                    className={`toggle-btn expense ${type === 'expense' ? 'active' : ''}`}
                    onClick={() => handleTypeChange('expense')}
                >
                    Expense
                </button>
            </div>

            <form onSubmit={onSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label htmlFor="text" className="form-label">Name / Description</label>
                        <input type="text" id="text" className="form-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Salary, Rent" />
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                        <label htmlFor="amount" className="form-label">Amount</label>
                        <input type="number" id="amount" className="form-input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" min="0" step="0.01" />
                    </div>
                </div>

                <div className="form-group" style={{ marginTop: '1.2rem' }}>
                    <label htmlFor="category" className="form-label">{type === 'income' ? 'Income Stream' : 'Category'}</label>
                    <select id="category" className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                        {type === 'expense' ? (
                            <>
                                <option value="Food">Food & Dining</option>
                                <option value="Transport">Transportation</option>
                                <option value="Utilities">Utilities & Bills</option>
                                <option value="Health">Health & Fitness</option>
                                <option value="Entertainment">Entertainment</option>
                                <option value="Other">Other</option>
                            </>
                        ) : (
                            <>
                                <option value="Salary">Salary / Paycheck</option>
                                <option value="Freelance">Freelance / Gig</option>
                                <option value="Investment">Investment Return</option>
                                <option value="Gift">Gift</option>
                                <option value="Other">Other</option>
                            </>
                        )}
                    </select>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {editingTransaction ? 'Update' : 'Add Item'}
                    </button>

                    <button type="button" className="btn-secondary" onClick={handleClear}>
                        Clear
                    </button>

                    {editingTransaction && (
                        <button type="button" className="btn-danger" onClick={() => deleteTransaction(editingTransaction.id)}>
                            Delete
                        </button>
                    )}
                </div>
            </form>

            {!editingTransaction && (
                <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                    <span className="form-label">{type === 'income' ? 'Quick Income Logging' : 'Quick Expense Logging'} (1-Click)</span>
                    <div className="quick-actions-row">
                        {type === 'expense' ? (
                            <>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Coffee', 5.50, 'Food', 'expense')}>☕ $5 Coffee</button>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Lunch', 15.00, 'Food', 'expense')}>🍔 $15 Lunch</button>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Gasoline', 40.00, 'Transport', 'expense')}>⛽ $40 Gas</button>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Gym', 30.00, 'Health', 'expense')}>🏋️ $30 Gym</button>
                            </>
                        ) : (
                            <>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Salary', 5000, 'Salary', 'income')}>💰 $5K Salary</button>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Freelance', 500, 'Freelance', 'income')}>💻 $500 Gig</button>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Gift', 100, 'Gift', 'income')}>🎁 $100 Gift</button>
                                <button className="quick-btn" onClick={() => handleQuickAdd('Dividends', 50, 'Investment', 'income')}>📈 $50 Divs</button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
