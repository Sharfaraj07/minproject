import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';

// Custom Active Shape for Hover Effect
const renderActiveShape = (props) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
    return (
        <g>
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius + 8}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={fill}
            />
            <Sector
                cx={cx}
                cy={cy}
                startAngle={startAngle}
                endAngle={endAngle}
                innerRadius={outerRadius + 10}
                outerRadius={outerRadius + 12}
                fill={fill}
            />
        </g>
    );
};

export const CategorySummary = ({ transactions }) => {
    const [activeIndex, setActiveIndex] = useState(-1);

    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const totalExpenses = expenseTransactions.reduce((acc, curr) => acc + curr.amount, 0);

    // Group by category
    const categoriesMap = expenseTransactions.reduce((acc, curr) => {
        const cat = curr.category || 'Other';
        if (!acc[cat]) {
            acc[cat] = 0;
        }
        acc[cat] += curr.amount;
        return acc;
    }, {});

    // Convert to array and sort by amount descending
    const data = Object.keys(categoriesMap)
        .map(key => ({
            name: key,
            value: categoriesMap[key],
            percentage: totalExpenses > 0 ? ((categoriesMap[key] / totalExpenses) * 100).toFixed(0) : 0
        }))
        .sort((a, b) => b.value - a.value);

    if (expenseTransactions.length === 0) {
        return (
            <div className="bento-box bento-summary">
                <h3 className="form-title">Categories</h3>
                <p className="empty-state">No expense data.</p>
            </div>
        );
    }

    // Pre-defined premium colors matching the neon theme
    const COLORS = {
        'Food': '#f59e0b', // Yellow/Orange
        'Transport': '#3b82f6', // Blue
        'Utilities': '#8b5cf6', // Indigo
        'Entertainment': '#ec4899', // Pink
        'Health': '#10b981', // Emerald
        'Other': '#94a3b8' // Slate
    };

    const getCategoryColor = (name) => {
        for (const key in COLORS) {
            if (name.includes(key)) return COLORS[key];
        }
        return COLORS['Other'];
    };

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{ background: 'var(--bg-primary)', padding: '8px 12px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                    <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600 }}>{payload[0].name}</p>
                    <p style={{ margin: 0, color: payload[0].payload.fill, fontWeight: 700 }}>${payload[0].value.toFixed(2)}</p>
                </div>
            );
        }
        return null;
    };

    const onPieEnter = (_, index) => {
        setActiveIndex(index);
    };

    const onPieLeave = () => {
        setActiveIndex(-1);
    };

    return (
        <div className="bento-box bento-summary" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 className="form-title" style={{ marginBottom: '0.5rem' }}>Top Spending</h3>

            <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', minHeight: '260px' }}>
                <div style={{ flex: 1, minHeight: '160px', position: 'relative' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="45%"
                                innerRadius={55}
                                outerRadius={75}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                                animationBegin={0}
                                animationDuration={1500}
                                activeIndex={activeIndex}
                                activeShape={renderActiveShape}
                                onMouseEnter={onPieEnter}
                                onMouseLeave={onPieLeave}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell - ${index} `} fill={getCategoryColor(entry.name)} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Interactive Center Insight */}
                    <div style={{
                        position: 'absolute', top: '45%', left: '50%', transform: 'translate(-50%, -50%)',
                        textAlign: 'center', pointerEvents: 'none', width: '90px'
                    }}>
                        {activeIndex >= 0 ? (
                            // Show hovered category details
                            <>
                                <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 800, color: getCategoryColor(data[activeIndex].name), lineHeight: 1 }}>
                                    {data[activeIndex].percentage}%
                                </span>
                                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-primary)', fontWeight: 700, display: 'block', marginTop: '4px' }}>
                                    {data[activeIndex].name}
                                </span>
                            </>
                        ) : (
                            // Default state: Total Expenses
                            <>
                                <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                                    ${totalExpenses.toFixed(0)}
                                </span>
                                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '1px', display: 'block', marginTop: '4px' }}>
                                    Total
                                </span>
                            </>
                        )}
                    </div>
                </div>

                {/* Custom Legend */}
                <div style={{ padding: '0 0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                    {data.slice(0, 3).map((entry, index) => (
                        <div key={`legend - ${index} `}
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem',
                                opacity: activeIndex === index || activeIndex === -1 ? 1 : 0.3,
                                transition: 'opacity 0.2s ease'
                            }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: getCategoryColor(entry.name) }} />
                                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{entry.name}</span>
                            </div>
                            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>${entry.value.toFixed(0)}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
