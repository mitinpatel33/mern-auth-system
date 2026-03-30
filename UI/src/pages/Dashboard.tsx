
import StatCard from "../components/dashboard/StatCard";
import ChartCard from "../components/dashboard/ChartCard";
import { useGetStatsQuery } from "../services/dashboardApi";
import MainLayout from "../layout/MainLayout";

export default function Dashboard() {
    const { data } = useGetStatsQuery();

    return (
        <MainLayout>
            <div className="grid grid-cols-3 gap-6 mb-6">
                <StatCard title="Users" value={data?.users || 0} />
                <StatCard title="Revenue" value={data?.revenue || 0} />
                <StatCard title="Orders" value={data?.orders || 0} />
            </div>

            <ChartCard />
        </MainLayout>
    );
}