"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { signInWithGoogle, supabaseBrowser } from "@/lib/supabase-browser";
import { useFavorites } from "./FavoritesProvider";

export default function AuthButton() {
  const t = useTranslations("auth");
  // 세션 구독은 FavoritesProvider 하나뿐 — 여기서 또 구독하면 리스너가 둘이 된다
  const { signedIn, ready } = useFavorites();

  // 로딩 자리는 로그인 버튼과 글자·여백이 같은 투명 상자다(invisible은 자리를 비우지 않는다).
  // 빈 자리를 텍스트 한 줄로 두면 버튼이 뜰 때 헤더가 4px 커져 페이지 전체가 밀리고,
  // 폭이 0이면 헤더 오른쪽이 가로로 55px 튄다. 번역을 그대로 써서 언어마다 폭이 맞는다.
  if (!ready)
    return (
      <span className="invisible rounded-md px-3 py-1.5 text-xs font-medium" aria-hidden="true">
        {t("signIn")}
      </span>
    );

  if (!signedIn) {
    return (
      <button
        type="button"
        onClick={async () => {
          const { error } = await signInWithGoogle();
          if (error) alert(t("failed"));
        }}
        className="rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-hover"
      >
        {t("signIn")}
      </button>
    );
  }

  return (
    <div className="flex h-7 items-center gap-2 text-xs">
      <Link href="/favorites" className="text-ink-soft hover:text-ink">
        {t("myList")}
      </Link>
      <button
        type="button"
        onClick={() => supabaseBrowser.auth.signOut()}
        className="text-ink-soft hover:text-ink"
      >
        {t("signOut")}
      </button>
    </div>
  );
}
