import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BadgeDollarSign, BellRing, CircleDollarSign, CreditCard, Goal, PiggyBank, Plus, Receipt, Target, TrendingUp, Wallet } from 'lucide-react';

type TransactionType = 'income' | 'expense';
type TransactionCategory =
  | 'Salary'
  | 'Freelance'
  | 'Rent'
  | 'Groceries'
  | 'Transport'
  | 'Health'
  | 'Entertainment'
  | 'Utilities'
  | 'Education'
  | 'Savings'
  | 'Other';

interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}

interface Budget {
  category: TransactionCategory;
  limit: number;
  spent: number;
}

interface GoalItem {
  name: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string;
}

const initialTransactions: Transaction[] = [
  { id: '1', title: 'Monthly Salary', amount: 3200, type: 'income', category: 'Salary', date: '2026-02-01' },
  { id: '2', title: 'Apartment Rent', amount: 980, type: 'expense', category: 'Rent', date: '2026-02-03' },
  { id: '3', title: 'Supermarket', amount: 165, type: 'expense', category: 'Groceries', date: '2026-02-04' },
  { id: '4', title: 'Freelance Design Task', amount: 540, type: 'income', category: 'Freelance', date: '2026-02-08' },
  { id: '5', title: 'Electricity + Water', amount: 132, type: 'expense', category: 'Utilities', date: '2026-02-10' },
  { id: '6', title: 'Metro Card Recharge', amount: 42, type: 'expense', category: 'Transport', date: '2026-02-12' },
];

const goals: GoalItem[] = [
  { name: 'Emergency Fund', targetAmount: 6000, savedAmount: 2500, deadline: '2026-12-31' },
  { name: 'Summer Vacation', targetAmount: 2800, savedAmount: 1100, deadline: '2026-07-01' },
  { name: 'New Laptop', targetAmount: 1900, savedAmount: 700, deadline: '2026-09-15' },
];

const subscriptions = [
  { service: 'Spotify Premium', amount: 11, renewal: 'Every month' },
  { service: 'Netflix', amount: 14, renewal: 'Every month' },
  { service: 'Cloud Storage', amount: 4, renewal: 'Every month' },
];

const recurringBills = [
  { title: 'Internet', amount: 39, dueDate: '5th' },
  { title: 'Mobile Plan', amount: 25, dueDate: '15th' },
  { title: 'Gym', amount: 29, dueDate: '21st' },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

const buildBudgets = (transactions: Transaction[]): Budget[] => {
  const budgetLimits: Record<string, number> = {
    Rent: 1100,
    Groceries: 500,
    Transport: 150,
    Health: 250,
    Entertainment: 200,
    Utilities: 220,
    Education: 180,
    Savings: 600,
    Other: 120,
  };

  return Object.entries(budgetLimits).map(([category, limit]) => {
    const spent = transactions
      .filter((item) => item.type === 'expense' && item.category === category)
      .reduce((total, item) => total + item.amount, 0);

    return {
      category: category as TransactionCategory,
      limit,
      spent,
    };
  });
};

const Index = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [formState, setFormState] = useState({
    title: '',
    amount: '',
    type: 'expense' as TransactionType,
    category: 'Other' as TransactionCategory,
  });

  const dashboardStats = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'income')
      .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((total, item) => total + item.amount, 0);

    const savingsRate = income === 0 ? 0 : Math.round(((income - expenses) / income) * 100);

    return {
      income,
      expenses,
      balance: income - expenses,
      savingsRate,
      transactionsCount: transactions.length,
    };
  }, [transactions]);

  const budgets = useMemo(() => buildBudgets(transactions), [transactions]);

  const addTransaction = (event: React.FormEvent) => {
    event.preventDefault();

    const parsedAmount = Number(formState.amount);
    if (!formState.title.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) return;

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      title: formState.title.trim(),
      amount: parsedAmount,
      type: formState.type,
      category: formState.category,
      date: new Date().toISOString().split('T')[0],
    };

    setTransactions((previous) => [newTransaction, ...previous]);
    setFormState({ title: '', amount: '', type: 'expense', category: 'Other' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-6xl space-y-6 p-4 pb-12 md:p-8">
        <header className="overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-emerald-500/20 via-cyan-500/15 to-indigo-500/20 p-6 shadow-2xl shadow-emerald-950/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-200">Personal finance manager</p>
              <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Pocket Finance Pro</h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300 md:text-base">
                A complete mobile-first finance app concept for Android: budget tracking, smart insights, goals, recurring bills,
                subscriptions, debt planning, and cashflow control — no login required.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-right">
              <p className="text-xs uppercase tracking-widest text-slate-400">Net balance</p>
              <p className="mt-2 text-3xl font-bold text-emerald-300">{formatCurrency(dashboardStats.balance)}</p>
              <p className="mt-1 text-xs text-slate-300">Savings rate: {dashboardStats.savingsRate}%</p>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total Income', value: formatCurrency(dashboardStats.income), icon: ArrowUpRight, color: 'text-emerald-300' },
            { label: 'Total Expenses', value: formatCurrency(dashboardStats.expenses), icon: ArrowDownRight, color: 'text-rose-300' },
            { label: 'Savings Pot', value: formatCurrency(dashboardStats.balance), icon: PiggyBank, color: 'text-cyan-300' },
            { label: 'Transactions', value: `${dashboardStats.transactionsCount}`, icon: Receipt, color: 'text-indigo-300' },
          ].map((item) => (
            <article key={item.label} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 backdrop-blur">
              <div className="flex items-start justify-between">
                <p className="text-xs uppercase tracking-wider text-slate-400">{item.label}</p>
                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
              <p className="mt-4 text-2xl font-semibold">{item.value}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">
          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 xl:col-span-3">
            <div className="mb-5 flex items-center gap-2">
              <Wallet className="h-5 w-5 text-emerald-300" />
              <h2 className="text-xl font-semibold">Quick Transaction</h2>
            </div>
            <form onSubmit={addTransaction} className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <input
                value={formState.title}
                onChange={(event) => setFormState((prev) => ({ ...prev, title: event.target.value }))}
                className="rounded-xl border border-white/15 bg-slate-950 p-3 text-sm outline-none ring-emerald-500 transition focus:ring"
                placeholder="Transaction label"
              />
              <input
                value={formState.amount}
                onChange={(event) => setFormState((prev) => ({ ...prev, amount: event.target.value }))}
                className="rounded-xl border border-white/15 bg-slate-950 p-3 text-sm outline-none ring-emerald-500 transition focus:ring"
                placeholder="Amount"
                type="number"
                min="0"
                step="0.01"
              />
              <select
                value={formState.type}
                onChange={(event) => setFormState((prev) => ({ ...prev, type: event.target.value as TransactionType }))}
                className="rounded-xl border border-white/15 bg-slate-950 p-3 text-sm outline-none ring-emerald-500 transition focus:ring"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <select
                value={formState.category}
                onChange={(event) => setFormState((prev) => ({ ...prev, category: event.target.value as TransactionCategory }))}
                className="rounded-xl border border-white/15 bg-slate-950 p-3 text-sm outline-none ring-emerald-500 transition focus:ring"
              >
                {['Salary', 'Freelance', 'Rent', 'Groceries', 'Transport', 'Health', 'Entertainment', 'Utilities', 'Education', 'Savings', 'Other'].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="md:col-span-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />
                Add transaction
              </button>
            </form>

            <div className="mt-6 space-y-2">
              {transactions.slice(0, 6).map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 p-3">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-slate-400">
                      {item.category} • {item.date}
                    </p>
                  </div>
                  <p className={`text-sm font-semibold ${item.type === 'income' ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 xl:col-span-2">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-cyan-300" />
              <h2 className="text-xl font-semibold">Budget guardrails</h2>
            </div>
            {budgets.slice(0, 6).map((budget) => {
              const progress = Math.min(100, Math.round((budget.spent / budget.limit) * 100));

              return (
                <div key={budget.category} className="space-y-2 rounded-xl border border-white/10 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>{budget.category}</span>
                    <span className={progress > 100 ? 'text-rose-300' : 'text-slate-300'}>
                      {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div
                      className={`h-2 rounded-full ${progress > 90 ? 'bg-rose-400' : 'bg-emerald-400'}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </article>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Goal className="h-5 w-5 text-indigo-300" />
              <h2 className="text-lg font-semibold">Savings goals</h2>
            </div>
            <div className="space-y-3">
              {goals.map((goal) => {
                const progress = Math.round((goal.savedAmount / goal.targetAmount) * 100);

                return (
                  <div key={goal.name} className="rounded-xl border border-white/10 p-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>{goal.name}</span>
                      <span>{progress}%</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {formatCurrency(goal.savedAmount)} of {formatCurrency(goal.targetAmount)} • by {goal.deadline}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-rose-300" />
              <h2 className="text-lg font-semibold">Subscriptions</h2>
            </div>
            <div className="space-y-3">
              {subscriptions.map((item) => (
                <div key={item.service} className="flex items-center justify-between rounded-xl border border-white/10 p-3 text-sm">
                  <div>
                    <p>{item.service}</p>
                    <p className="text-xs text-slate-400">{item.renewal}</p>
                  </div>
                  <span className="font-semibold">{formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className="mb-4 flex items-center gap-2">
              <BellRing className="h-5 w-5 text-amber-300" />
              <h2 className="text-lg font-semibold">Recurring bills</h2>
            </div>
            <div className="space-y-3">
              {recurringBills.map((bill) => (
                <div key={bill.title} className="rounded-xl border border-white/10 p-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span>{bill.title}</span>
                    <span className="font-semibold">{formatCurrency(bill.amount)}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Due every {bill.dueDate}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 md:grid-cols-3">
          {[
            {
              icon: CircleDollarSign,
              title: 'Debt paydown mode',
              description: 'Track debts using avalanche or snowball methods and project payoff dates instantly.',
            },
            {
              icon: TrendingUp,
              title: 'Smart insights',
              description: 'Receive spending anomaly alerts, monthly trend cards, and category optimization tips.',
            },
            {
              icon: BadgeDollarSign,
              title: 'Offline & private',
              description: 'No account needed. Keep everything local for a truly personal, private finance assistant.',
            },
          ].map((feature) => (
            <article key={feature.title} className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
              <feature.icon className="mb-2 h-5 w-5 text-emerald-300" />
              <h3 className="text-sm font-semibold">{feature.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{feature.description}</p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Index;
