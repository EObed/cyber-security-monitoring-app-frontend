import {ThreatsTable} from "@/components/threats/ThreatsTable";

export default function ThreatsPage() {
    return (
        <div className="space-y-6 p-4">
            <div>
                <h1 className="text-3xl font-bold text-foreground">Threats</h1>
                <p className="text-muted-foreground mt-2">
                    Manage and monitor active threats across Accra
                </p>
            </div>

            <ThreatsTable />
        </div>
    );
}
