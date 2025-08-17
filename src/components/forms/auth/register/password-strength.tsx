"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type PasswordStrengthProps = {
  password?: string;
  confirmPassword?: string;
  onValidationChange?: (valid: boolean) => void;
  isFocused?: boolean; // <-- parent passes input focus state
};

const PasswordStrength = ({
  password = "",
  confirmPassword = "",
  onValidationChange,
  isFocused = false,
}: PasswordStrengthProps) => {
  const [showBox, setShowBox] = useState(false);

  // Checks
  const checks = useMemo(() => {
    const startsWithLetter = /^\p{L}/u.test(password);
    const hasLetter = /\p{L}/u.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\p{N}/u.test(password);
    const hasSymbol = /[\p{P}\p{S}]/u.test(password);
    const minLength = password.length >= 12;
    const passwordsMatch = password.length > 0 && password === confirmPassword;

    return {
      startsWithLetter,
      hasUppercase,
      hasLowercase,
      hasNumber,
      hasSymbol,
      minLength,
      passwordsMatch,
    };
  }, [password, confirmPassword]);

  const order: Array<keyof typeof checks> = [
    "startsWithLetter",
    "hasUppercase",
    "hasLowercase",
    "hasNumber",
    "hasSymbol",
    "minLength",
    "passwordsMatch",
  ];

  const passedCount = order.reduce((n, k) => n + (checks[k] ? 1 : 0), 0);
  const allPassed = passedCount === order.length;

  // Notify parent
  useEffect(() => {
    onValidationChange?.(allPassed);
  }, [allPassed, onValidationChange]);

  // Handle show/hide logic with timer
  useEffect(() => {
    if (isFocused && !allPassed) {
      setShowBox(true);
    }
    if (allPassed) {
      setShowBox(true);
      const timer = setTimeout(() => setShowBox(false), 2000);
      return () => clearTimeout(timer);
    }
    if (!isFocused && !allPassed) {
      setShowBox(false);
    }
  }, [isFocused, allPassed]);

  const wrapperClasses = [
    "w-full max-w-xl px-4 py-3 rounded-lg border-2 border-dashed transition-colors",
    allPassed
      ? "border-green-500 bg-green-500/10"
      : "border-destructive bg-destructive/5",
  ].join(" ");

  return (
    <AnimatePresence initial={false}>
      {showBox && (
        <motion.div
          key={allPassed ? "success" : "checks"}
          className={wrapperClasses}
          aria-live="polite"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {allPassed ? (
            <motion.p
              key="success-msg"
              className="text-sm font-medium text-green-500"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              قدرت رمز عبور شما خوب است
            </motion.p>
          ) : (
            <>
              <h4 className="mb-2 text-sm text-muted-foreground">
                رمز ورود باید شامل :
              </h4>

              <ul className="flex w-full flex-col gap-2">
                <CheckItem
                  ok={checks.startsWithLetter}
                  text="رمز ورود باید با حروف آغاز شود"
                />
                <CheckItem ok={checks.hasUppercase} text="حداقل یک حرف بزرگ (A–Z)" />
                <CheckItem ok={checks.hasLowercase} text="حداقل یک حرف کوچک (a–z)" />
                <CheckItem ok={checks.hasNumber} text="حداقل یک عدد" />
                <CheckItem ok={checks.hasSymbol} text="حداقل یک نماد (مثل !@#$)" />
                <CheckItem ok={checks.minLength} text="حداقل ۱۲ کاراکتر" />
                <CheckItem ok={checks.passwordsMatch} text="تکرار رمز عبور یکسان است" />
              </ul>

              {/* Stepper */}
              <div
                className="mt-3"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={order.length}
                aria-valuenow={passedCount}
              >
                <div className={`grid grid-cols-7 gap-1`}>
                  {order.map((k) => (
                    <motion.div
                      key={k}
                      className={[
                        "h-1.5 rounded-full",
                        checks[k] ? "bg-green-500" : "bg-muted",
                      ].join(" ")}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {passedCount}/{order.length} شرایط رعایت شده است
                </p>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CheckItem = ({ ok, text }: { ok: boolean; text: string }) => (
  <li className="flex items-center gap-2 text-sm text-muted-foreground">
    {ok ? (
      <CheckCircle2 className="h-4 w-4 text-green-600" aria-hidden="true" />
    ) : (
      <XIcon className="h-4 w-4 text-destructive" aria-hidden="true" />
    )}
    <span className={ok ? "text-foreground" : ""}>{text}</span>
    <span className="sr-only">{ok ? "قبول شد" : "رد شد"}</span>
  </li>
);

export default PasswordStrength;
