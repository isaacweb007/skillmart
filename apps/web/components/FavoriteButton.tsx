"use client";

import { useTranslations } from "next-intl";
import { signInWithGoogle } from "@/lib/supabase-browser";
import { useFavorites } from "./FavoritesProvider";

export default function FavoriteButton({ skillId }: { skillId: string }) {
  const t = useTranslations("auth");
  const { ids, signedIn, ready, toggle } = useFavorites();
  const on = ids.has(skillId);
  const needsSignIn = ready && !signedIn;
  // ready 전에는 로그인했는지 모른다 — 누를 수 있게 두면 로그인한 회원도 구글로 보낸다.
  // 이름이 담기/빼기로 바뀌므로 aria-pressed는 붙이지 않는다("빼기, 눌림"으로 읽힌다).
  return (
    <button
      type="button"
      disabled={!ready}
      aria-label={needsSignIn ? t("signInToSave") : on ? t("remove") : t("save")}
      title={needsSignIn ? t("signInToSave") : undefined}
      onClick={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!signedIn) {
          const { error } = await signInWithGoogle();
          if (error) alert(t("failed"));
          return;
        }
        void toggle(skillId);
      }}
      className={`rounded-lg px-2 py-1 text-sm transition-colors ${
        on ? "text-accent" : "text-ink-soft enabled:hover:text-ink"
      }`}
    >
      {on ? "♥" : "♡"}
    </button>
  );
}
