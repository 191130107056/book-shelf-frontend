interface StatCardProps{
    label:string;
    value: string| number | undefined;
    icon : React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({label,value,icon}) => (
    <div className="bg-card-bg border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow ">
        <div className="p-3 bg-brand-primary/10 text-brand-primary rounded-xl">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</p>
            <p className="text-2xl font-black mt-1">{value ?? 0}</p>
        </div>
    </div>
)