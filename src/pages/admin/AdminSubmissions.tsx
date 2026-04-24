import { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { Download, FilterX } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Enums, Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";

type AppRole = Enums<"app_role">;

type SubmissionProfileRow = Pick<Tables<"submission_profile">, "display_name" | "gender_code" | "age_band" | "nationality_code">;
type SubmissionRow = Pick<
  Tables<"submissions">,
  "id" | "token" | "locale" | "status" | "completed_at" | "created_at" | "duration_seconds" | "result_type_id"
> & {
  submission_profile: SubmissionProfileRow | SubmissionProfileRow[] | null;
};

interface NormalizedSubmissionRow extends Omit<SubmissionRow, "submission_profile"> {
  profile: SubmissionProfileRow | null;
}

interface FilterState {
  fromDate: string;
  toDate: string;
  locale: string;
  status: string;
  gender: string;
  ageBand: string;
  nationality: string;
  resultTypeId: string;
}

interface RoleCapabilities {
  showToken: boolean;
  showName: boolean;
  showRawName: boolean;
  showDemographics: boolean;
}

const ROLE_PRIORITY: AppRole[] = ["super_admin", "admin", "content_manager", "analyst", "user"];

const DEFAULT_FILTERS: FilterState = {
  fromDate: "",
  toDate: "",
  locale: "all",
  status: "all",
  gender: "all",
  ageBand: "all",
  nationality: "all",
  resultTypeId: "all",
};

function resolveHighestRole(roles: AppRole[]): AppRole | null {
  if (!roles.length) return null;
  const sorted = [...roles].sort((a, b) => ROLE_PRIORITY.indexOf(a) - ROLE_PRIORITY.indexOf(b));
  return sorted[0] ?? null;
}

function getRoleCapabilities(role: AppRole | null): RoleCapabilities {
  if (role === "super_admin" || role === "admin") {
    return { showToken: true, showName: true, showRawName: true, showDemographics: true };
  }
  if (role === "content_manager") {
    return { showToken: false, showName: true, showRawName: false, showDemographics: true };
  }
  if (role === "analyst") {
    return { showToken: false, showName: false, showRawName: false, showDemographics: true };
  }
  return { showToken: false, showName: false, showRawName: false, showDemographics: false };
}

function normalizeProfile(value: SubmissionRow["submission_profile"]): SubmissionProfileRow | null {
  if (!value) return null;
  if (Array.isArray(value)) return value[0] ?? null;
  return value;
}

function maskName(value: string | null | undefined): string {
  if (!value) return "—";
  if (value.length <= 1) return "*";
  return value[0] + "*".repeat(Math.max(1, value.length - 1));
}

function formatDateTime(value: string | null): string {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

export default function AdminSubmissions() {
  const [rows, setRows] = useState<SubmissionRow[]>([]);
  const [resultTypeMap, setResultTypeMap] = useState<Record<string, string>>({});
  const [currentRole, setCurrentRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [pageSize, setPageSize] = useState<number>(20);
  const [page, setPage] = useState<number>(1);

  const capabilities = useMemo(() => getRoleCapabilities(currentRole), [currentRole]);
  const visibleColumnCount = useMemo(
    () => 6 + (capabilities.showToken ? 1 : 0) + (capabilities.showName ? 1 : 0) + (capabilities.showDemographics ? 3 : 0),
    [capabilities],
  );

  const normalizedRows = useMemo<NormalizedSubmissionRow[]>(
    () =>
      rows.map((row) => ({
        ...row,
        profile: normalizeProfile(row.submission_profile),
      })),
    [rows],
  );

  const localeOptions = useMemo(
    () => Array.from(new Set(normalizedRows.map((row) => row.locale))).sort(),
    [normalizedRows],
  );

  const genderOptions = useMemo(
    () => Array.from(new Set(normalizedRows.map((row) => row.profile?.gender_code).filter(Boolean) as string[])).sort(),
    [normalizedRows],
  );

  const ageBandOptions = useMemo(
    () => Array.from(new Set(normalizedRows.map((row) => row.profile?.age_band).filter(Boolean) as string[])).sort(),
    [normalizedRows],
  );

  const nationalityOptions = useMemo(
    () => Array.from(new Set(normalizedRows.map((row) => row.profile?.nationality_code).filter(Boolean) as string[])).sort(),
    [normalizedRows],
  );

  const resultTypeOptions = useMemo(
    () =>
      Object.entries(resultTypeMap)
        .map(([id, label]) => ({ id, label }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [resultTypeMap],
  );

  const filteredRows = useMemo(() => {
    const fromMillis = filters.fromDate ? new Date(`${filters.fromDate}T00:00:00`).getTime() : null;
    const toMillis = filters.toDate ? new Date(`${filters.toDate}T23:59:59`).getTime() : null;

    return normalizedRows.filter((row) => {
      const createdMillis = new Date(row.created_at).getTime();
      const profile = row.profile;

      if (fromMillis !== null && createdMillis < fromMillis) return false;
      if (toMillis !== null && createdMillis > toMillis) return false;
      if (filters.locale !== "all" && row.locale !== filters.locale) return false;
      if (filters.status !== "all" && row.status !== filters.status) return false;
      if (filters.resultTypeId !== "all" && (row.result_type_id ?? "") !== filters.resultTypeId) return false;
      if (filters.gender !== "all" && (profile?.gender_code ?? "") !== filters.gender) return false;
      if (filters.ageBand !== "all" && (profile?.age_band ?? "") !== filters.ageBand) return false;
      if (filters.nationality !== "all" && (profile?.nationality_code ?? "") !== filters.nationality) return false;

      return true;
    });
  }, [normalizedRows, filters]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(filteredRows.length / pageSize)), [filteredRows.length, pageSize]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  useEffect(() => {
    setPage(1);
  }, [filters, pageSize]);

  const pagedRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  const load = async () => {
    setLoading(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session) {
        const roleRes = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", sessionData.session.user.id);
        if (roleRes.error) throw roleRes.error;
        const roles = (roleRes.data ?? []).map((item) => item.role);
        setCurrentRole(resolveHighestRole(roles));
      } else {
        setCurrentRole(null);
      }

      const [submissionsRes, resultTypesRes] = await Promise.all([
        supabase
          .from("submissions")
          .select(
            "id, token, locale, status, completed_at, created_at, duration_seconds, result_type_id, " +
              "submission_profile(display_name, gender_code, age_band, nationality_code)",
          )
          .order("created_at", { ascending: false })
          .limit(5000),
        supabase
          .from("result_types")
          .select("id, code, result_type_translations(locale, name)"),
      ]);

      if (submissionsRes.error) throw submissionsRes.error;
      if (resultTypesRes.error) throw resultTypesRes.error;

      const map: Record<string, string> = {};
      (resultTypesRes.data ?? []).forEach((item) => {
        const ko = item.result_type_translations.find((translation) => translation.locale === "ko");
        map[item.id] = ko?.name ?? item.code;
      });

      setResultTypeMap(map);
      setRows((submissionsRes.data ?? []) as SubmissionRow[]);
    } catch (error) {
      console.error(error);
      toast({ title: "참여 데이터를 불러오지 못했습니다.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleFilterChange = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const exportXlsx = () => {
    if (!filteredRows.length) {
      toast({ title: "내보낼 데이터가 없습니다.", variant: "destructive" });
      return;
    }

    const exportRows = filteredRows.map((row) => {
      const profile = row.profile;
      const base: Record<string, string | number | null> = {
        created_at: row.created_at,
        completed_at: row.completed_at,
        status: row.status,
        locale: row.locale,
        result_type: row.result_type_id ? resultTypeMap[row.result_type_id] ?? row.result_type_id : "",
        duration_seconds: row.duration_seconds ?? null,
      };

      if (capabilities.showToken) {
        base.token = row.token;
      }

      if (capabilities.showName) {
        base.name = capabilities.showRawName ? profile?.display_name ?? "" : maskName(profile?.display_name);
      }

      if (capabilities.showDemographics) {
        base.gender = profile?.gender_code ?? "";
        base.age_band = profile?.age_band ?? "";
        base.nationality = profile?.nationality_code ?? "";
      }

      return base;
    });

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "submissions");
    XLSX.writeFile(workbook, `submissions_${new Date().toISOString().slice(0, 10)}.xlsx`);
    toast({ title: "엑셀 파일을 다운로드했습니다." });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-serif text-2xl font-bold">참여자 데이터</h1>
          <p className="text-sm text-muted-foreground">
            전체 {normalizedRows.length}건 / 필터 {filteredRows.length}건
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">역할: {currentRole ?? "unknown"}</Badge>
          <Button onClick={exportXlsx} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            XLSX
          </Button>
        </div>
      </div>

      <div className="grid gap-3 rounded-md border border-border bg-card p-3 md:grid-cols-4">
        <div className="space-y-1">
          <Label>시작일</Label>
          <Input
            type="date"
            value={filters.fromDate}
            onChange={(event) => handleFilterChange("fromDate", event.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label>종료일</Label>
          <Input type="date" value={filters.toDate} onChange={(event) => handleFilterChange("toDate", event.target.value)} />
        </div>
        <div className="space-y-1">
          <Label>언어</Label>
          <Select value={filters.locale} onValueChange={(value) => handleFilterChange("locale", value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              {localeOptions.map((locale) => (
                <SelectItem key={locale} value={locale}>{locale}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>상태</Label>
          <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              <SelectItem value="in_progress">in_progress</SelectItem>
              <SelectItem value="completed">completed</SelectItem>
              <SelectItem value="abandoned">abandoned</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>결과 유형</Label>
          <Select value={filters.resultTypeId} onValueChange={(value) => handleFilterChange("resultTypeId", value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              {resultTypeOptions.map((item) => (
                <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>성별</Label>
          <Select value={filters.gender} onValueChange={(value) => handleFilterChange("gender", value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              {genderOptions.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>연령대</Label>
          <Select value={filters.ageBand} onValueChange={(value) => handleFilterChange("ageBand", value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              {ageBandOptions.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>국적</Label>
          <Select value={filters.nationality} onValueChange={(value) => handleFilterChange("nationality", value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체</SelectItem>
              {nationalityOptions.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" onClick={resetFilters}>
            <FilterX className="mr-2 h-4 w-4" />
            필터 초기화
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Label className="text-xs text-muted-foreground">페이지 크기</Label>
          <Select value={String(pageSize)} onValueChange={(value) => setPageSize(Number(value))}>
            <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>생성일시</TableHead>
              <TableHead>완료일시</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>언어</TableHead>
              <TableHead>결과유형</TableHead>
              {capabilities.showToken && <TableHead>토큰</TableHead>}
              {capabilities.showName && <TableHead>이름</TableHead>}
              {capabilities.showDemographics && <TableHead>성별</TableHead>}
              {capabilities.showDemographics && <TableHead>나이</TableHead>}
              {capabilities.showDemographics && <TableHead>국적</TableHead>}
              <TableHead>소요(초)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={visibleColumnCount} className="text-center text-sm text-muted-foreground">
                  불러오는 중…
                </TableCell>
              </TableRow>
            ) : pagedRows.length ? (
              pagedRows.map((row) => {
                const profile = row.profile;
                const name = capabilities.showRawName ? profile?.display_name ?? "—" : maskName(profile?.display_name);
                return (
                  <TableRow key={row.id}>
                    <TableCell className="text-xs">{formatDateTime(row.created_at)}</TableCell>
                    <TableCell className="text-xs">{formatDateTime(row.completed_at)}</TableCell>
                    <TableCell>{row.status}</TableCell>
                    <TableCell>{row.locale}</TableCell>
                    <TableCell>{row.result_type_id ? resultTypeMap[row.result_type_id] ?? row.result_type_id : "—"}</TableCell>
                    {capabilities.showToken && <TableCell className="font-mono text-xs">{row.token}</TableCell>}
                    {capabilities.showName && <TableCell>{name}</TableCell>}
                    {capabilities.showDemographics && <TableCell>{profile?.gender_code ?? "—"}</TableCell>}
                    {capabilities.showDemographics && <TableCell>{profile?.age_band ?? "—"}</TableCell>}
                    {capabilities.showDemographics && <TableCell>{profile?.nationality_code ?? "—"}</TableCell>}
                    <TableCell>{row.duration_seconds ?? "—"}</TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={visibleColumnCount} className="text-center text-sm text-muted-foreground">
                  조건에 맞는 데이터가 없습니다.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          페이지 {page} / {totalPages}
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPage((prev) => Math.max(1, prev - 1))} disabled={page <= 1}>
            이전
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={page >= totalPages}
          >
            다음
          </Button>
        </div>
      </div>
    </div>
  );
}
