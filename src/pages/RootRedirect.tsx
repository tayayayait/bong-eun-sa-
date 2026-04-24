import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { detectBrowserLocale } from "@/i18n/dict";

export default function RootRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    const stored = localStorage.getItem("bongeunsa.locale");
    const target = stored || detectBrowserLocale();
    navigate(`/${target}`, { replace: true });
  }, [navigate]);
  return null;
}
