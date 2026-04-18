import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui';

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fade-in">
      <div className="text-8xl font-black text-slate-200 dark:text-slate-700 mb-4">404</div>
      <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">الصفحة غير موجودة</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">عذراً، الصفحة التي تبحث عنها غير موجودة أو ربما تم نقلها.</p>
      <Button onClick={() => navigate('/')} icon={<span>←</span>}>العودة للرئيسية</Button>
    </div>
  );
}
