import React from 'react';

export const TransactionList = ({
    transactions,
    onEdit,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    onExport
}) => {
    // 1. First Filter
    const filteredTransactions = transactions.filter(t =>
        t.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.category && t.category.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    // 2. Then Sort
    const sortedTransactions = [...filteredTransactions].sort((a, b) => {
        switch (sortBy) {
            case 'newest': return b.id - a.id;
            case 'oldest': return a.id - b.id;
            case 'highest': return Math.abs(b.amount) - Math.abs(a.amount);
            case 'lowest': return Math.abs(a.amount) - Math.abs(b.amount);
            default: return b.id - a.id;
        }
    });

    return (
        <div className="bento-box bento-transactions">
            <div className="transaction-header">
                <h3 className="form-title" style={{ marginBottom: 0 }}>Timeline</h3>

                <div className="search-wrapper">
                    <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filter-controls">
                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="highest">Highest Amount</option>
                        <option value="lowest">Lowest Amount</option>
                    </select>
                    <button className="export-btn" onClick={onExport} title="Export to CSV">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        Export
                    </button>
                </div>
            </div>

            {sortedTransactions.length === 0 ? (
                <p className="empty-state">No matching transactions found.</p>
            ) : (
                <ul className="transaction-list">
                    {sortedTransactions.map(transaction => (
                        <li
                            key={transaction.id}
                            className="transaction-item"
                            onClick={() => onEdit(transaction.id)}
                        >
                            <div className="item-left">
                                <div className={`icon-circle ${transaction.type === 'income' ? 'icon-income' : 'icon-expense'}`}>
                                    {transaction.type === 'income' ? '↓' : '↑'}
                                </div>
                                <div className="item-details">
                                    <span className="item-title">{transaction.text}</span>
                                    <span className="item-date">{transaction.date} {transaction.category ? `• ${transaction.category}` : ''}</span>
                                </div>
                            </div>
                            <div className="item-amount-col">
                                <span className={`item-amount ${transaction.type === 'income' ? 'amt-inc' : 'amt-exp'}`}>
                                    {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(0)}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
