"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function PublicError({ reset }: { reset: () => void }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <section className="scaffold-page error-state" role="alert">
      <h1>Не удалось загрузить данные</h1>
      <p>Проверьте подключение к API и попробуйте ещё раз.</p>
      <button
        className="pill"
        disabled={pending}
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
      >
        {pending ? "Загрузка…" : "Повторить попытку"}
      </button>
    </section>
  );
}
