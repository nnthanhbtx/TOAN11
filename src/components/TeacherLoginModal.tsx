import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  X,
  AlertCircle,
  Loader2,
  LogIn,
  KeyRound,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import {
  signInTeacherWithGoogle,
  TEACHER_ADMIN_EMAIL,
} from '../services/firebase';

interface TeacherLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (payload: {
    method: 'password' | 'google';
    token?: string | null;
    email?: string | null;
  }) => void;
  isCloudAdmin: boolean;
  cloudAdminEmail?: string | null;
}

interface AuthStatusResponse {
  configured: boolean;
  envConfigured: boolean;
  canClaimFirstRun: boolean;
  authenticated: boolean;
}

export const TeacherLoginModal: React.FC<TeacherLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  isCloudAdmin,
  cloudAdminEmail,
}) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [checkingStatus, setCheckingStatus] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setErrorMsg(null);
    setInfoMsg(null);

    let active = true;
    setCheckingStatus(true);
    fetch('/api/teacher-auth', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error('API_UNAVAILABLE');
        const data = (await res.json()) as AuthStatusResponse;
        if (active) {
          setAuthStatus(data);
        }
      })
      .catch(() => {
        if (active) {
          setAuthStatus(null);
        }
      })
      .finally(() => {
        if (active) setCheckingStatus(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isFirstRunSetup = Boolean(authStatus && authStatus.canClaimFirstRun);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const trimmed = password.trim();
    if (!trimmed) {
      setErrorMsg('Vui lòng nhập mật khẩu Giáo viên.');
      return;
    }

    if (isFirstRunSetup) {
      if (trimmed.length < 6) {
        setErrorMsg('Mật khẩu thiết lập phải có ít nhất 6 ký tự.');
        return;
      }
      if (trimmed !== confirmPassword.trim()) {
        setErrorMsg('Xác nhận mật khẩu chưa khớp. Vui lòng nhập lại.');
        return;
      }
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/teacher-auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: isFirstRunSetup ? 'setup' : 'login',
          password: trimmed,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.needsSetup) {
          setAuthStatus({
            configured: false,
            envConfigured: false,
            canClaimFirstRun: true,
            authenticated: false,
          });
        }
        setErrorMsg(
          data?.error ||
            'Không thể xác thực mật khẩu lúc này. Vui lòng kiểm tra cấu hình TEACHER_PASSWORD hoặc đăng nhập bằng Google Giáo viên.'
        );
        return;
      }

      if (data?.ok && typeof data?.token === 'string') {
        setPassword('');
        setConfirmPassword('');
        onLoginSuccess({
          method: 'password',
          token: data.token,
        });
        onClose();
        return;
      }

      setErrorMsg('Phản hồi xác thực không hợp lệ.');
    } catch {
      setErrorMsg(
        'Máy chủ xác thực mật khẩu chưa sẵn sàng trên môi trường tĩnh này. Bạn có thể đăng nhập ngay bằng Google Giáo viên bên dưới hoặc kiểm tra biến TEACHER_PASSWORD trên Vercel.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleTeacherLogin = async () => {
    setErrorMsg(null);
    setInfoMsg(null);
    setIsGoogleLoading(true);
    try {
      const result = await signInTeacherWithGoogle();
      if (!result.ok) {
        setErrorMsg(result.error || 'Đăng nhập Google không thành công.');
        return;
      }
      onLoginSuccess({
        method: 'google',
        email: result.email || TEACHER_ADMIN_EMAIL,
      });
      onClose();
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#071126] border border-amber-500/40 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#0b1739] via-[#13224c] to-[#0b1739] border-b border-sky-800/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-[#040817] flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <ShieldCheck className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white leading-tight">
                Đăng Nhập Giao Diện Giáo Viên
              </h3>
              <p className="text-[11px] text-sky-300 mt-0.5">
                Mở khóa Tạo đề Word/PDF, Thống kê & Quản lý dữ liệu
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#071126] hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors cursor-pointer"
            title="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Student protection notice */}
          <div className="p-3 rounded-xl bg-sky-950/70 border border-sky-800/70 text-xs text-sky-200 leading-relaxed flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>
              Mặc định đường link chia sẻ mở ở <strong className="text-white">Giao diện Học sinh</strong> (chỉ xem lý thuyết, làm bài và xem bảng xếp hạng, không thể sửa/xoá dữ liệu).
            </span>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-xs text-rose-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/50 text-xs text-emerald-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{infoMsg}</span>
            </div>
          )}

          {/* Password form */}
          <form onSubmit={handlePasswordSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="teacher-password-input"
                className="flex items-center justify-between text-xs font-bold text-sky-200 mb-1.5"
              >
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  {isFirstRunSetup
                    ? 'Thiết lập mật khẩu Giáo viên lần đầu'
                    : 'Mật khẩu Giáo viên'}
                </span>
                {checkingStatus && (
                  <span className="text-[10px] text-sky-400 font-normal">Đang kiểm tra...</span>
                )}
              </label>

              <div className="relative">
                <input
                  id="teacher-password-input"
                  type={showPassword ? 'text' : 'password'}
                  autoFocus
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={
                    isFirstRunSetup
                      ? 'Nhập mật khẩu Giáo viên muốn đặt...'
                      : 'Nhập mật khẩu Giáo viên...'
                  }
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-[#0b1739] border border-sky-700/80 text-sm text-white placeholder-sky-400/50 focus:outline-none focus:border-amber-400 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-sky-400 hover:text-white cursor-pointer"
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isFirstRunSetup && (
              <div>
                <label
                  htmlFor="teacher-password-confirm"
                  className="block text-xs font-bold text-sky-200 mb-1.5"
                >
                  Nhập lại mật khẩu Giáo viên
                </label>
                <input
                  id="teacher-password-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Xác nhận lại mật khẩu..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b1739] border border-sky-700/80 text-sm text-white placeholder-sky-400/50 focus:outline-none focus:border-amber-400 transition-colors"
                />
                <p className="text-[11px] text-amber-300/90 mt-1.5">
                  Biến môi trường <code className="font-mono text-white">TEACHER_PASSWORD</code> chưa được đặt nên bạn có thể đặt mật khẩu cho phiên máy chủ hiện tại.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || isGoogleLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-[#040817] font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              <span>
                {isFirstRunSetup ? 'Lưu Mật Khẩu & Vào Chế Độ Giáo Viên' : 'Đăng Nhập Bằng Mật Khẩu'}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-sky-900" />
            <span className="shrink mx-3 text-[11px] font-semibold text-sky-400 uppercase tracking-wider">
              Hoặc xác thực quản trị Cloud
            </span>
            <div className="flex-grow border-t border-sky-900" />
          </div>

          {/* Google Admin Sign-in */}
          {isCloudAdmin ? (
            <button
              type="button"
              onClick={() => {
                onLoginSuccess({
                  method: 'google',
                  email: cloudAdminEmail || TEACHER_ADMIN_EMAIL,
                });
                onClose();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>Tiếp tục với quyền Giáo viên ({cloudAdminEmail || TEACHER_ADMIN_EMAIL})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleGoogleTeacherLogin}
              disabled={isGoogleLoading || isLoading}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0b1739] hover:bg-sky-900/80 border border-sky-700/80 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isGoogleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
              )}
              <span>Đăng nhập Google Giáo viên (Mở quyền xoá/lưu đề Cloud)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
