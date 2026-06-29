export const loginStrings = {
    title: "Sign in to your account",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "••••••••",
    buttonText: "Sign in",
    loadingText: "Signing in…",
    footerText: "New to Finance Manager?",
    linkText: "Create an account",
    apiFallbackError: "Login failed. Please check your credentials.",
    successTitle: "Welcome back!",
    successDesc: "You have logged in successfully.",
};

export const registerStrings = {
    title: "Create a new account",
    emailLabel: "Email address",
    usernameLabel: "Username",
    passwordLabel: "Password",
    confirmPasswordLabel: "Confirm Password",
    buttonText: "Register",
    loadingText: "Creating account…",
    footerText: "Already have an account?",
    linkText: "Sign in",
    apiFallbackError: "Something went wrong. Please try again.",
    successTitle: "Account created!",
    successDesc: "You can now sign in.",
};

export const validationStrings = {
    emailRequired: "Email is required",
    emailInvalid: "Please enter a valid email",
    usernameRequired: "Username is required",
    passwordRequired: "Password is required",
    passwordMin: "Min 6 characters",
    confirmPasswordRequired: "Please confirm your password",
    passwordsDoNotMatch: "Passwords do not match",
};

export const AppStrings = {

    fab: {
        addExpense: 'Add Expense',
        addCategory: 'Add Category',
    },

    pages: {
        dashboard: { description: "Here's what's happening with your money." },
        categories: { description: 'Manage your expense categories.' },
        expenses: { description: 'Track and manage all your expenses.' },
        summary: { description: 'A full overview of your financial activity.' },
        settings: { description: 'Manage your account settings.' },
    },
} as const;

export const categoryStrings = {
    // Modal
    createTitle: 'New Category',
    editTitle: 'Edit Category',
    nameField: 'Category Name',
    nameRequired: 'Category name is required.',
    nameMinLength: 'At least 2 characters.',
    colorField: 'Color',
    budgetField: 'Budget',
    budgetHint: 'optional · can be set later',
    budgetInvalid: 'Must be a valid positive number.',
    createBtn: 'Create Category',
    saveBtn: 'Save Changes',
    savingBtn: 'Saving…',
    cancelBtn: 'Cancel',
    // Delete dialog
    deleteTitle: 'Delete Category',
    deleteDesc: 'This will permanently delete this category. Expenses linked to it will lose their category. This cannot be undone.',
    deleteConfirm: 'Delete',
    deleteCancel: 'Cancel',
    // Page
    pageDesc: 'Manage your expense categories.',
    tableNameCol: 'Name',
    tableBudgetCol: 'Budget',
    tableCreatedCol: 'Created',
    tableActionsCol: 'Actions',
    addBtn: '+ Add Category',
    emptyTitle: 'No categories yet',
    emptyDesc: 'Create your first category to start organising expenses.',
    // Errors
    duplicateError: 'A category with this name already exists.',
    fetchError: 'Failed to load categories.',
    saveError: 'Failed to save category.',
    deleteError: 'Failed to delete category.',
} as const;

export const expenseStrings = {
    // Modal
    createTitle: 'New Expense',
    editTitle: 'Edit Expense',
    amountField: 'Amount',
    amountRequired: 'Amount is required.',
    amountInvalid: 'Enter a valid positive amount.',
    categoryField: 'Category',
    categoryPlaceholder: 'Select a category',
    categoryRequired: 'Please select a category.',
    dateField: 'Date',
    dateRequired: 'Date is required.',
    noteField: 'Note',
    noteRequired: 'Note is required.',
    createBtn: 'Add Expense',
    saveBtn: 'Save Changes',
    savingBtn: 'Saving…',
    cancelBtn: 'Cancel',
    // Delete dialog
    deleteTitle: 'Delete Expense',
    deleteDesc: 'This will permanently delete this expense. This cannot be undone.',
    deleteConfirm: 'Delete',
    deleteCancel: 'Cancel',
    // Page
    pageDesc: 'Track and manage all your expenses.',
    tableNoteCol: 'Note',
    tableAmountCol: 'Amount',
    tableCategoryCol: 'Category',
    tableDateCol: 'Date',
    tableActionsCol: 'Actions',
    addBtn: '+ Add Expense',
    emptyTitle: 'No expenses yet',
    emptyDesc: 'Add your first expense to start tracking.',
    // Errors
    fetchError: 'Failed to load expenses.',
    saveError: 'Failed to save expense.',
    deleteError: 'Failed to delete expense.',
} as const;

export const summaryStrings = {
    pageDesc: 'Browse your expenses by day, week, month, or year.',
    noExpenses: 'No expenses',
    noExpensesDesc: 'Nothing recorded for',
    fetchError: 'Failed to load summary.',
    fetchErrorDesc: 'Please try again.',
    // Table headers
    tableNoteCol: 'Note',
    tableCategoryCol: 'Category',
    tableDateCol: 'Date',
    tableAmountCol: 'Amount',
    // Period bar
    expense: 'expense',
    expenses: 'expenses',
} as const;

export const settingsStrings = {
    pageDesc: 'Manage your account settings.',
    accountTitle: 'Account',
    usernameLabel: 'Username',
    emailLabel: 'Email',
    joinedLabel: 'Joined',
    dangerTitle: 'Danger zone',
    dangerDesc: 'Permanently delete your account and all associated data, including categories and expenses.',
    deleteBtn: 'Delete account',
    deleteTitle: 'Delete account',
    deleteDesc: 'This will permanently delete your account, all categories, and all expenses. This cannot be undone.',
    confirmLabel: 'Type your username to confirm',
    confirmPlaceholder: 'Enter your username',
    deleteConfirm: 'Delete account',
    deleteCancel: 'Cancel',
    deletingBtn: 'Deleting…',
    successTitle: 'Account deleted',
    successDesc: 'Your account and all data have been permanently removed.',
    deleteError: 'Failed to delete account.',
} as const;

export const dashboardStrings = {
    welcome: 'Welcome back,',
    fetchError: 'Failed to load dashboard.',
    fetchErrorDesc: 'Please try again.',
    // Stat cards
    statBudget: 'Total Budget',
    statThisMonth: 'This Month',
    statAllTime: 'All-time Spent',
    statRemaining: 'Remaining',
    statOverBudget: 'Over budget',
    statUsed: '% used',
    // Charts
    spendingOverview: 'Spending Overview',
    byCategory: 'By Category',
    noCategoryData: 'No data for this period.',
    noBarData: 'No expense data yet.',
    // Recent
    recentTransactions: 'Recent Transactions',
    viewAll: 'View all',
    noTransactions: 'No transactions yet.',
    // Range labels
    range1M: '1M',
    range3M: '3M',
    range6M: '6M',
} as const;