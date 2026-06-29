import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import type { AppDispatch } from '@/store';
import {
    deleteUser,
    selectAuthLoading,
    selectCurrentUser,
    clearAuthError,
} from '@/store/slices/authSlice';
import { resetCategories } from '@/store/slices/categorySlice';
import { resetExpenses } from '@/store/slices/expenseSlice';
import { resetSummary } from '@/store/slices/summarySlice';

import { settingsStrings as S } from '@/utils/appString';
import { t } from '@/theme/theme';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel,
    AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';

import { Trash2, User, AlertTriangle } from 'lucide-react';

export default function SettingsPage() {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const user = useSelector(selectCurrentUser);
    const loading = useSelector(selectAuthLoading);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [confirmText, setConfirmText] = useState('');

    const username = user?.username ?? '';
    const email = user?.email ?? '';
    const joinedDate = user?._id && user._id.length === 24
        ? new Date(parseInt(user._id.substring(0, 8), 16) * 1000).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        })
        : '—';

    const canConfirm = confirmText === username;

    const openDeleteDialog = () => {
        setConfirmText('');
        setDeleteOpen(true);
    };

    const closeDeleteDialog = () => {
        setDeleteOpen(false);
        setConfirmText('');
    };

    const handleDelete = async () => {
        if (!user?._id || !canConfirm) return;

        try {
            await dispatch(deleteUser(user._id)).unwrap();
            dispatch(resetCategories());
            dispatch(resetExpenses());
            dispatch(resetSummary());
            toast.success(S.successTitle, { description: S.successDesc });
            navigate('/login', { replace: true });
        } catch (err: any) {
            const msg = err?.payload ?? S.deleteError;
            toast.error(S.deleteError, { description: typeof msg === 'string' ? msg : 'Please try again.' });
            dispatch(clearAuthError());
        }
    };

    return (
        <div className="space-y-5">
            <p className={`text-sm ${t.textMuted}`}>{S.pageDesc}</p>

            <Card className={`border ${t.cardChart}`}>
                <CardHeader className="px-5 pt-5 pb-3">
                    <CardTitle className={`text-sm font-semibold flex items-center gap-2 ${t.textPrimary}`}>
                        <User className="w-4 h-4" />
                        {S.accountTitle}
                    </CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <p className={`text-xs font-medium ${t.textMuted}`}>{S.usernameLabel}</p>
                            <p className={`text-sm mt-1 ${t.textPrimary}`}>{username}</p>
                        </div>
                        <div>
                            <p className={`text-xs font-medium ${t.textMuted}`}>{S.emailLabel}</p>
                            <p className={`text-sm mt-1 ${t.textPrimary}`}>{email}</p>
                        </div>
                        <div>
                            <p className={`text-xs font-medium ${t.textMuted}`}>{S.joinedLabel}</p>
                            <p className={`text-sm mt-1 ${t.textPrimary}`}>{joinedDate}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="border border-red-200 bg-red-50/50">
                <CardHeader className="px-5 pt-5 pb-3">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2 text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                        {S.dangerTitle}
                    </CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5">
                    <p className={`text-xs leading-relaxed mb-4 ${t.textMuted}`}>{S.dangerDesc}</p>
                    <Button
                        variant="outline"
                        onClick={openDeleteDialog}
                        className="text-xs h-8 border-red-300 text-red-600 hover:bg-red-100 hover:text-red-700"
                    >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        {S.deleteBtn}
                    </Button>
                </CardContent>
            </Card>

            <AlertDialog open={deleteOpen} onOpenChange={open => !open && closeDeleteDialog()}>
                <AlertDialogContent className={`w-[calc(100vw-2rem)] max-w-sm rounded-lg ${t.popoverBg}`}>
                    <AlertDialogHeader>
                        <AlertDialogTitle className={`flex items-center gap-2 text-sm font-semibold ${t.textPrimary}`}>
                            <div className="w-7 h-7 rounded-lg bg-red-100 flex items-center justify-center shrink-0">
                                <Trash2 className="w-3.5 h-3.5 text-red-500" />
                            </div>
                            {S.deleteTitle}
                        </AlertDialogTitle>
                        <AlertDialogDescription className={`text-xs leading-relaxed ${t.textMuted}`}>
                            {S.deleteDesc}
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="space-y-2 py-1">
                        <Label htmlFor="confirm-username" className={`text-xs ${t.textMuted}`}>
                            {S.confirmLabel}
                        </Label>
                        <Input
                            id="confirm-username"
                            value={confirmText}
                            onChange={e => setConfirmText(e.target.value)}
                            placeholder={S.confirmPlaceholder}
                            className="text-sm h-9"
                            autoComplete="off"
                        />
                        {confirmText.length > 0 && !canConfirm && (
                            <p className="text-xs text-red-500">Username does not match.</p>
                        )}
                    </div>

                    <AlertDialogFooter className="flex flex-row justify-end gap-2 pt-1">
                        <AlertDialogCancel
                            onClick={closeDeleteDialog}
                            disabled={loading}
                            className={`text-xs h-8 ${t.btnGhost}`}
                        >
                            {S.deleteCancel}
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={(e) => {
                                e.preventDefault();
                                void handleDelete();
                            }}
                            disabled={!canConfirm || loading}
                            className="text-xs h-8 bg-red-500 hover:bg-red-600 text-white border-0 disabled:opacity-50"
                        >
                            {loading ? S.deletingBtn : S.deleteConfirm}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
