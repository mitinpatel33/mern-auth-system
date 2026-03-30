type Props = {
    title: string;
    value: number;
};

export default function StatCard({ title, value }: Props) {
    return (
        <div className="bg-white/10 p-5 rounded-xl text-white">
            <h3>{title}</h3>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    );
}