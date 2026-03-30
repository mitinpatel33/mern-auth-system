import { useGetChartQuery } from "../../services/dashboardApi";
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

export default function ChartCard() {
    const { data = [] } = useGetChartQuery();

    return (
        <div className="bg-white/10 p-5 rounded-xl text-white">
            <h2 className="mb-4">Analytics 📈</h2>

            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                    <XAxis dataKey="name" stroke="#fff" />
                    <YAxis stroke="#fff" />
                    <Tooltip />
                    <Line dataKey="value" stroke="#00f2ff" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}