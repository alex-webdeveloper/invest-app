import { Suspense } from "react";
import AnalyticsTableSkeleton from "@/ui/analytics/analytics-table-skeleton";
import AnalyticsTable from "@/ui/analytics/analytics-table";
import SearchStock from "@/ui/stocks/search-stock";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Аналитика",
  description: "Вся информация предоставлена Московской биржей (MOEX ISS API) в режиме реального времени: девиденты акций ведущих компаний.",
  robots: 'noindex, nofollow',
  alternates: {
    canonical: undefined,
  },
};

export default async function AnalyticsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <section className="py-10 sm:py-16">
      <div className="px-4 sm:px-6 lg:px-8">
        <h1 className="text-center mb-6 text-2xl sm:text-3xl font-semibold text-foreground">
          Акции с дивидендами
        </h1>
        <SearchStock placeholder="Введите название или тикер"/>
        <Suspense fallback={<AnalyticsTableSkeleton />}>
          <AnalyticsTable query={query} currentPage={currentPage} />
        </Suspense>
      </div>
    </section>
  );
}
