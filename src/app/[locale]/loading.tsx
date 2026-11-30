import { getTranslations } from "next-intl/server";
import { PageLoadingSkeleton } from "@/components/layout/page-loading-skeleton";

export default async function Loading() {
  const t = await getTranslations("Common");
  return <PageLoadingSkeleton label={t("loading")} />;
}
