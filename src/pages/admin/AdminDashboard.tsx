import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(var(--destructive))",
  "hsl(var(--muted-foreground))",
  "hsl(var(--ring))",
];

interface DashboardStats {
  total: number;
  completed: number;
  today: number;
  avgSec: number;
}

interface ByDayPoint {
  day: string;
  count: number;
}

interface ByResultPoint {
  name: string;
  value: number;
}

interface ResultTypeTranslation {
  locale: string;
  name: string;
}

interface ResultTypeRow {
  id: string;
  result_type_translations: ResultTypeTranslation[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({ total: 0, completed: 0, today: 0, avgSec: 0 });
  const [byDay, setByDay] = useState<ByDayPoint[]>([]);
  const [byResult, setByResult] = useState<ByResultPoint[]>([]);

  useEffect(() => {
    (async () => {
      const { data: submissions } = await supabase
        .from("submissions")
        .select("id, status, created_at, completed_at, duration_seconds, result_type_id");

      const all = submissions ?? [];
      const completed = all.filter((submission) => submission.status === "completed");

      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);

      const todayCount = all.filter((submission) => new Date(submission.created_at) >= startOfToday).length;
      const avgSec = completed.length
        ? Math.round(
            completed.reduce((acc, submission) => acc + (submission.duration_seconds ?? 0), 0) /
              completed.length,
          )
        : 0;

      setStats({
        total: all.length,
        completed: completed.length,
        today: todayCount,
        avgSec,
      });

      const dailyCounter: Record<string, number> = {};
      for (let idx = 13; idx >= 0; idx -= 1) {
        const day = new Date();
        day.setDate(day.getDate() - idx);
        dailyCounter[day.toISOString().slice(0, 10)] = 0;
      }

      all.forEach((submission) => {
        const key = submission.created_at.slice(0, 10);
        if (key in dailyCounter) {
          dailyCounter[key] += 1;
        }
      });

      setByDay(Object.entries(dailyCounter).map(([day, count]) => ({ day: day.slice(5), count })));

      const { data: resultTypes } = await supabase
        .from("result_types")
        .select("id, result_type_translations(locale, name)");

      const rows = (resultTypes as unknown as ResultTypeRow[] | null) ?? [];
      const resultNameMap: Record<string, string> = {};
      rows.forEach((row) => {
        const korean = row.result_type_translations.find((translation) => translation.locale === "ko");
        resultNameMap[row.id] = korean?.name ?? row.id.slice(0, 6);
      });

      const resultCountMap: Record<string, number> = {};
      completed.forEach((submission) => {
        if (submission.result_type_id) {
          resultCountMap[submission.result_type_id] = (resultCountMap[submission.result_type_id] ?? 0) + 1;
        }
      });

      setByResult(
        Object.entries(resultCountMap).map(([id, value]) => ({
          name: resultNameMap[id] ?? id.slice(0, 6),
          value,
        })),
      );
    })();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total Submissions", value: stats.total },
          { label: "Completed", value: stats.completed },
          { label: "Today", value: stats.today },
          { label: "Avg Duration (sec)", value: stats.avgSec },
        ].map((item) => (
          <Card key={item.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">{item.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{item.value.toLocaleString()}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byDay}>
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Result Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={byResult} dataKey="value" nameKey="name" outerRadius={80} label>
                  {byResult.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
