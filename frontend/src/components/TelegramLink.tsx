import { site } from "../data/site";

export function TelegramLink({ label = "Написать в Telegram" }: { label?: string }) {
  return (
    <a className="pill telegram" href={site.telegramHref}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.8 4.2c.4-1.6-.6-2.1-1.9-1.6L2.5 9.5c-1.4.6-1.4 1.4-.2 1.8l4.5 1.4c.9.3 1.4.1 2.1-.3l8.5-5.5c.5-.3.7 0 .3.4l-6.8 6.2c-.8.7-.8 1.3.1 1.9l6.2 4.5c1.1.7 1.8.3 2.1-1z" />
      </svg>
      {label}
    </a>
  );
}
