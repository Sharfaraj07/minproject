import React from 'react';

export const BudgetWidget = ({ expenses, monthlyBudget }) => {
    const percentage = Math.min((expenses / monthlyBudget) * 100, 100);

    // Color code based on proximity to budget
    let ringColor = 'var(--accent-brand)'; // Normal
    if (percentage > 75) ringColor = '#f59e0b'; // Warning (Yellow)
    if (percentage > 90) ringColor = 'var(--accent-expense)'; // Danger (Red)

    const remaining = Math.max(monthlyBudget - expenses, 0);

    return (
        <div className="bento-box bento-budget">
            <div className="budget-ring-container">
                <div
                    className="budget-ring"
                    style={{
                        background: `conic-gradient(${ringColor} ${percentage}%, transparent 0%)`
                    }}
                ></div>
                <div className="budget-inner">
                    <span className="budget-percent" style={{ color: ringColor }}>
                        {percentage.toFixed(0)}%
                    </span>
                    <span className="budget-sub">Spent</span>
                </div>
            </div>
            <div className="budget-status">
                <h4>Monthly Budget</h4>
                <p>${remaining.toFixed(0)} remaining of ${monthlyBudget}</p>
            </div>
        </div>
    );
};
