import * as React from 'react';
import {
  Download,
  Keyboard,
  Monitor,
  Moon,
  RotateCcw,
  Save,
  Smartphone,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  Dialog,
  DialogContent,
  DisclaimerBanner,
} from '@/components/ui';
import { getAllBlueprints } from '@/data/registry';
import { exportAllData, importAllData, resetAllData } from '@/lib/db';
import { DEFAULT_PROFILE } from '@/lib/defaults';
import type { ExamCategory } from '@/lib/schema';
import { STRINGS } from '@/lib/strings';
import { useAppStore } from '@/lib/store';
import { cn, getTodayIsoDate } from '@/lib/utils';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function SettingsPage(): React.ReactElement {
  const profile = useAppStore((s) => s.profile);
  const settings = useAppStore((s) => s.settings);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const updateSettings = useAppStore((s) => s.updateSettings);
  const hydrate = useAppStore((s) => s.hydrate);
  const pushToast = useAppStore((s) => s.pushToast);

  const blueprints = React.useMemo(() => getAllBlueprints(), []);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const resetReturnFocusRef = React.useRef<HTMLButtonElement | null>(null);

  const [targetExams, setTargetExams] = React.useState<string[]>(profile.targetExams);
  const [examDate, setExamDate] = React.useState<string>(profile.examDate);
  const [alevelExamDate, setAlevelExamDate] = React.useState<string>(
    profile.alevelExamDate ?? DEFAULT_PROFILE.alevelExamDate ?? '2027-03-14',
  );
  const [dailyGoal, setDailyGoal] = React.useState<number>(profile.dailyGoal);
  const [targetScores, setTargetScores] = React.useState<Record<string, number>>(
    profile.targetScores,
  );
  const [resetOpen, setResetOpen] = React.useState(false);
  const [deferredPrompt, setDeferredPrompt] = React.useState<BeforeInstallPromptEvent | null>(null);

  React.useEffect(() => {
    setTargetExams(profile.targetExams);
    setExamDate(profile.examDate);
    setAlevelExamDate(profile.alevelExamDate ?? DEFAULT_PROFILE.alevelExamDate ?? '2027-03-14');
    setDailyGoal(profile.dailyGoal);
    setTargetScores(profile.targetScores);
  }, [profile]);

  React.useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleSaveProfile = async () => {
    await updateProfile({
      onboardingDone: true,
      targetExams: targetExams.length > 0 ? targetExams : ['tgat1'],
      examDate,
      alevelExamDate,
      dailyGoal,
      targetScores,
    });
    pushToast(STRINGS.common.save, 'success');
  };

  const handleExport = async () => {
    const payload = await exportAllData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `preppass-th-backup-${getTodayIsoDate()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    pushToast(STRINGS.settings.exportSuccess, 'success');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importAllData(text);
      await hydrate();
      pushToast(STRINGS.settings.importSuccess, 'success');
    } catch {
      pushToast(STRINGS.settings.importError, 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = async () => {
    await resetAllData();
    await hydrate();
    setResetOpen(false);
    pushToast(STRINGS.settings.resetSuccess, 'warning');
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    setDeferredPrompt(null);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-ink">{STRINGS.settings.title}</h1>
      </header>

      {/* Profile & TCAS Goals */}
      <Card className="space-y-4">
        <CardHeader className="mb-0">
          <CardTitle>{STRINGS.settings.profileSection}</CardTitle>
        </CardHeader>

        <div className="space-y-3">
          {(['tgat', 'tpat', 'alevel'] as ExamCategory[]).map((cat) => {
            const group = blueprints.filter((bp) => bp.category === cat);
            if (group.length === 0) return null;
            return (
              <div key={cat} className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {STRINGS.categories[cat]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.map((bp) => {
                    const active = targetExams.includes(bp.exam);
                    return (
                      <button
                        key={bp.exam}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setTargetExams((prev) =>
                            prev.includes(bp.exam)
                              ? prev.filter((x) => x !== bp.exam)
                              : [...prev, bp.exam],
                          )
                        }
                        className={cn(
                          'min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition',
                          active
                            ? 'border-brand-solid bg-brand-solid text-white'
                            : 'border-border bg-surface text-ink-muted hover:text-ink',
                        )}
                      >
                        {bp.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.settings.examDateLabel}
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            />
          </label>
          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.settings.alevelDateLabel}
            <input
              type="date"
              value={alevelExamDate}
              onChange={(e) => setAlevelExamDate(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            />
          </label>
          <label className="block text-xs font-semibold text-ink-muted">
            {STRINGS.onboarding.dailyGoalLabel} ({STRINGS.common.items})
            <input
              type="number"
              min={5}
              max={200}
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Math.min(200, Math.max(5, Number(e.target.value))))}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
            />
          </label>
        </div>

        <div className="space-y-4">
          {(['tgat', 'tpat', 'alevel'] as ExamCategory[]).map((cat) => {
            const group = blueprints.filter((bp) => bp.category === cat);
            if (group.length === 0) return null;
            return (
              <div key={cat} className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {STRINGS.categories[cat]}
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {group.map((bp) => (
                    <label key={bp.exam} className="block text-xs text-ink-muted">
                      {STRINGS.settings.targetShortPrefix} {bp.code} (/{bp.maxScore})
                      <input
                        type="number"
                        min={0}
                        max={bp.maxScore}
                        value={targetScores[bp.exam] ?? Math.round(bp.maxScore * 0.7)}
                        onChange={(e) =>
                          setTargetScores((prev) => ({
                            ...prev,
                            [bp.exam]: Math.min(bp.maxScore, Math.max(0, Number(e.target.value))),
                          }))
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-border bg-paper px-3 text-sm text-ink"
                      />
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <Button onClick={() => void handleSaveProfile()}>
          <Save className="h-4 w-4" />
          {STRINGS.common.save}
        </Button>
      </Card>

      {/* Appearance & Reading Comfort */}
      <Card className="space-y-4">
        <CardHeader className="mb-0">
          <CardTitle>{STRINGS.settings.appearanceSection}</CardTitle>
        </CardHeader>

        <div>
          <p className="mb-2 text-xs font-semibold text-ink-muted">{STRINGS.settings.themeLabel}</p>
          <div
            role="group"
            aria-label={STRINGS.settings.themeLabel}
            className="grid grid-cols-3 gap-2"
          >
            {(
              [
                ['light', STRINGS.settings.themeLight, Sun],
                ['dark', STRINGS.settings.themeDark, Moon],
                ['system', STRINGS.settings.themeSystem, Monitor],
              ] as const
            ).map(([val, label, Icon]) => (
              <button
                key={val}
                type="button"
                aria-pressed={settings.theme === val}
                onClick={() => void updateSettings({ theme: val })}
                className={cn(
                  'flex min-h-[44px] items-center justify-center gap-2 rounded-xl border text-xs font-semibold transition',
                  settings.theme === val
                    ? 'border-brand bg-brand-soft text-brand'
                    : 'border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-ink-muted">
            {STRINGS.settings.fontSizeLabel}
          </p>
          <div
            role="group"
            aria-label={STRINGS.settings.fontSizeLabel}
            className="grid grid-cols-3 gap-2"
          >
            {(
              [
                ['sm', STRINGS.settings.fontSm],
                ['md', STRINGS.settings.fontMd],
                ['lg', STRINGS.settings.fontLg],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={settings.fontSize === val}
                onClick={() => void updateSettings({ fontSize: val })}
                className={cn(
                  'min-h-[44px] rounded-xl border text-xs font-semibold transition',
                  settings.fontSize === val
                    ? 'border-brand bg-brand-soft text-brand'
                    : 'border-border bg-surface text-ink-muted hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="reading-prose mt-3 rounded-xl border border-border bg-surface-muted/40 p-3 text-ink">
            {STRINGS.settings.fontPreviewText}
          </p>
        </div>
      </Card>

      {/* Data Backup & Portability */}
      <Card className="space-y-3">
        <CardHeader className="mb-0">
          <CardTitle>{STRINGS.settings.dataSection}</CardTitle>
        </CardHeader>
        <p className="text-sm text-ink-muted">{STRINGS.settings.dataDesc}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => void handleExport()}>
            <Download className="h-4 w-4" />
            {STRINGS.settings.exportBtn}
          </Button>
          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4" />
            {STRINGS.settings.importBtn}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => void handleImport(e)}
          />
          <Button
            variant="danger"
            onClick={(e) => {
              resetReturnFocusRef.current = e.currentTarget;
              setResetOpen(true);
            }}
          >
            <Trash2 className="h-4 w-4" />
            {STRINGS.settings.resetBtn}
          </Button>
        </div>
      </Card>

      {/* Shortcuts & PWA */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Keyboard className="h-4 w-4 text-brand" />
              {STRINGS.settings.shortcutsSection}
            </CardTitle>
          </CardHeader>
          <ul className="space-y-1.5 text-xs text-ink-muted">
            <li>
              <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-ink">
                1–5
              </kbd>{' '}
              {STRINGS.settings.shortcutSelectChoice}
            </li>
            <li>
              <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-ink">
                F
              </kbd>{' '}
              {STRINGS.settings.shortcutFlagItem}
            </li>
            <li>
              <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-ink">
                ← / →
              </kbd>{' '}
              {STRINGS.settings.shortcutNavigateItem}
            </li>
          </ul>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Smartphone className="h-4 w-4 text-brand" />
              {STRINGS.settings.pwaSection}
            </CardTitle>
          </CardHeader>
          {deferredPrompt ? (
            <Button size="sm" onClick={() => void handleInstallPwa()}>
              {STRINGS.settings.pwaInstallBtn}
            </Button>
          ) : (
            <p className="text-xs text-ink-muted">{STRINGS.settings.pwaInstalledText}</p>
          )}
          <div className="mt-3 flex items-center gap-2">
            <Badge>{STRINGS.settings.licenseText}</Badge>
          </div>
        </Card>
      </div>

      <DisclaimerBanner />

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent
          title={STRINGS.settings.resetConfirmTitle}
          description={STRINGS.settings.resetConfirmDesc}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            const el = resetReturnFocusRef.current;
            if (el?.isConnected) el.focus();
          }}
        >
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setResetOpen(false)}>
              {STRINGS.common.cancel}
            </Button>
            <Button variant="danger" onClick={() => void handleReset()}>
              <RotateCcw className="h-4 w-4" />
              {STRINGS.common.confirm}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
