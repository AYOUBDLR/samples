import { Fragment, useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

const INITIAL_SECONDS = 23 * 3600 + 53 * 60 + 51;

export function CountdownTimer() {
  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    try {
      const saved = window.sessionStorage.getItem('fs_drop_deadline');
      if (saved) {
        const remaining = Math.floor((Number(saved) - Date.now()) / 1000);
        if (remaining > 0 && remaining <= INITIAL_SECONDS) {
          return remaining;
        }
      }
      const deadline = Date.now() + INITIAL_SECONDS * 1000;
      window.sessionStorage.setItem('fs_drop_deadline', String(deadline));
    } catch {
      // Ignore storage access restrictions
    }
    return INITIAL_SECONDS;
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          try {
            window.sessionStorage.setItem(
              'fs_drop_deadline',
              String(Date.now() + INITIAL_SECONDS * 1000)
            );
          } catch {
            // Ignore
          }
          return INITIAL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  const units = [
    { label: 'Days', value: pad(days) },
    { label: 'Hours', value: pad(hours) },
    { label: 'Mins', value: pad(minutes) },
    { label: 'Secs', value: pad(seconds) },
  ];

  return (
    <div
      className="my-1 w-full max-w-xl mx-auto text-center"
      role="timer"
      aria-live="off"
      aria-label={`Limited drop ends in ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
    >
      <div className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-wide text-zinc-600 uppercase mb-3">
        <Clock className="w-3.5 h-3.5 text-[#DF1B72] shrink-0" aria-hidden="true" />
        <span>Limited Drop Allocation Ends In</span>
      </div>

      <div className="flex items-start justify-center gap-1 sm:gap-2.5">
        {units.map((unit, index) => (
          <Fragment key={unit.label}>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 sm:gap-1.5">
                {unit.value.split('').map((digit, digitIdx) => (
                  <div
                    key={`${unit.label}-${digitIdx}`}
                    className="w-9 h-12 sm:w-12 sm:h-14 rounded-xl bg-[#0B0B0F] shadow-[0_6px_14px_-4px_rgba(9,9,11,0.35)] border border-zinc-800 flex items-center justify-center"
                  >
                    <span className="font-display text-2xl sm:text-[32px] font-extrabold leading-none tabular-nums text-[#FF3E91]">
                      {digit}
                    </span>
                  </div>
                ))}
              </div>
              <span className="mt-1.5 text-[11px] font-semibold tracking-wide text-zinc-500 uppercase">
                {unit.label}
              </span>
            </div>

            {index < units.length - 1 && (
              <span
                className="font-display text-2xl sm:text-3xl font-black text-zinc-900 leading-[3rem] sm:leading-[3.5rem] px-0.5 select-none"
                aria-hidden="true"
              >
                :
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
