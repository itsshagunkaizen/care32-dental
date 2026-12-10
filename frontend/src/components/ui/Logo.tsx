
export default function Logo() {
  return (
    <a
      href="#home"
      aria-label="Care 32 Dental Clinic Home"
      className="inline-flex items-center gap-3"
    >
      <svg
        viewBox="0 0 80 90"
        className="h-12 w-12"
        aria-hidden="true"
      >
        <path
          d="M40 12 C15 -1 2 18 12 42 C18 57 19 79 29 79 C36 79 32 54 40 54 C48 54 44 79 51 79 C61 79 62 57 68 42 C78 18 65 -1 40 12Z"
          fill="none"
          stroke="#103E43"
          strokeWidth="3"
        />

        <text
          x="40"
          y="42"
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          fill="#103E43"
        >
          32
        </text>

        <path
          d="M65 0 V14 M58 7 H72"
          stroke="#C4A574"
          strokeWidth="2"
        />
      </svg>

      <div>
        <span className="block text-2xl font-extrabold tracking-wide text-primary">
          CARE 32
        </span>

        <span className="block text-[9px] font-semibold tracking-[0.25em] text-primary">
          DENTAL CLINIC
        </span>
      </div>
    </a>
  )
}
