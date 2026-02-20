import React from 'react';

export const BalanceCard = ({ income, expense }) => {
    const total = income - expense;

    return (
        <div className="bento-box bento-balance" style={{ color: 'white' }}>
            <div className="balance-header">
                <h4 className="balance-label">Total Balance</h4>
                <h1 className="balance-amount">${total.toFixed(2)}</h1>
            </div>

            <div className="balance-details">
                <div className="balance-item">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <p className="balance-item-label">Income</p>
                        <p className="balance-item-amount">${income.toFixed(2)}</p>
                    </div>
                </div>
                <div className="balance-item">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <p className="balance-item-label">Expense</p>
                        <p className="balance-item-amount">${expense.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
