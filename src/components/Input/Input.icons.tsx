import css from "./Input.module.css";

export const EyeIcon = ({ hidden }: { hidden: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={css.icon}>
    {hidden ? (
      <>
        <path d="M3 6.5 21 19.5" stroke="currentColor" strokeWidth="2" />
        <path
          d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-1.4 2.4-3.6 3.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </>
    ) : (
      <>
        <path
          d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </>
    )}
  </svg>
);

export const ClearIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={css.icon}>
    <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
