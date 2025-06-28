import CountUp from "@/Components/CountUp";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";

const stats = [
    { id: 1, name: "Aktif", value: 67 },
    { id: 2, name: "Total aktif hari ini", value: 119 },
    { id: 3, name: "Daftar Pengguna Aplikasi", value: 2060 },
];

export default function Status() {
    return (
        <div className="bg-gray-100 py-24 sm:py-32 relative isolate overflow-hidden">
            <motion.div
                variants={fadeIn(0.2, "spring", 0.2, 0.35)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.25 }}
                className="mx-auto max-w-7xl px-6 lg:px-8"
            >
                <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
                    {stats.map((stat) => (
                        <div
                            key={stat.id}
                            className="mx-auto flex max-w-xs flex-col gap-y-4"
                        >
                            <dt className="text-base/7 text-gray-600">
                                {stat.name}
                            </dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                                <CountUp to={stat.value} separator="." />
                            </dd>
                        </div>
                    ))}
                </dl>
            </motion.div>
        </div>
    );
}
