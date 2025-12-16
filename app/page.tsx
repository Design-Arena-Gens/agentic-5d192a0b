import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <div className={styles.logoWrapper}>
        <svg
          className={styles.logo}
          viewBox="0 0 240 240"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="business-agent-logo"
        >
          <title id="business-agent-logo">
            Modern business agent holding a briefcase
          </title>
          <defs>
            <linearGradient
              id="agent_primary"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#1f4db8" />
              <stop offset="100%" stopColor="#3aa6f8" />
            </linearGradient>
            <linearGradient
              id="agent_secondary"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#d0d7df" />
              <stop offset="100%" stopColor="#8b96a9" />
            </linearGradient>
          </defs>

          <circle
            cx="120"
            cy="120"
            r="108"
            fill="url(#agent_secondary)"
            opacity="0.25"
          />

          <path
            d="M120 54c13.807 0 25 11.193 25 25s-11.193 25-25 25-25-11.193-25-25 11.193-25 25-25z"
            fill="url(#agent_secondary)"
          />

          <path
            d="M75 182c-1.065-33.173 6.739-54.742 20.772-66.251 7.874-6.529 17.703-9.749 24.228-10.624 2.365-.317 4.776-.317 7.141 0 6.525.875 16.354 4.095 24.228 10.624C165.261 127.258 173.065 148.827 172 182h-97z"
            fill="url(#agent_primary)"
          />

          <path
            d="M84 174c6.236-26.254 18.74-39.381 37.5-39.381S152.764 147.746 159 174h-75z"
            fill="#183a7a"
            opacity="0.55"
          />

          <path
            d="M172 182l-18.5-38.75c-1.77-3.703 1.274-7.9 5.335-7.246 9.623 1.547 18.652 7.577 23.169 17.967 3.842 8.807 2.333 18.98-2.318 28.029H172z"
            fill="url(#agent_secondary)"
          />

          <path
            d="M105 182h-18.5c-2.267 0-3.715-2.417-2.64-4.406l17.058-31.793c1.322-2.463 4.907-2.452 6.209.019L118 164l-13 18z"
            fill="#0f203f"
            opacity="0.75"
          />

          <path
            d="M171 182h-85c-4.418 0-8 3.582-8 8v2h101v-2c0-4.418-3.582-8-8-8z"
            fill="#0d1629"
            opacity="0.55"
          />

          <rect
            x="164"
            y="148"
            width="38"
            height="38"
            rx="6"
            fill="url(#agent_secondary)"
          />

          <path
            d="M175 148h17.5c3.59 0 6.5 2.91 6.5 6.5V184h-11c-.552 0-1-.448-1-1v-18h-12.5c-.552 0-1-.448-1-1V149c0-.552.448-1 1-1z"
            fill="#0f203f"
            opacity="0.4"
          />
        </svg>
      </div>
      <section className={styles.meta}>
        <h1>Modern Business Agent</h1>
        <p>
          Professional, trustworthy, and ready to represent your clients with a
          polished corporate presence.
        </p>
      </section>
    </main>
  );
}
