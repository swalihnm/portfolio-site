"use client";
import QRCode from "qrcode";
import { useCallback, useEffect, useState } from "react";
import { Copy, Download, TriangleAlert } from "lucide-react";
import { isProductionUrl } from "@/lib/site";

interface Target { label: string; path: string }

const OPTS = { errorCorrectionLevel: "Q" as const, margin: 4, color: { dark: "#000000", light: "#ffffff" } };

function save(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

export function QrGenerator({ siteUrl, targets }: { siteUrl: string; targets: Target[] }) {
  const [path, setPath] = useState("");
  const [preview, setPreview] = useState("");
  const [copied, setCopied] = useState(false);
  const url = siteUrl + path;
  const ok = isProductionUrl(siteUrl);
  const slug = path ? path.replace(/\W+/g, "-").replace(/^-|-$/g, "") : "portfolio";

  useEffect(() => {
    let live = true;
    QRCode.toDataURL(url, { ...OPTS, width: 480 }).then((d) => live && setPreview(d));
    return () => { live = false; };
  }, [url]);

  const png = useCallback(async (width: number, name: string) => {
    save(await QRCode.toDataURL(url, { ...OPTS, width }), name);
  }, [url]);

  const svg = useCallback(async () => {
    const s = await QRCode.toString(url, { ...OPTS, type: "svg" });
    const blob = new Blob([s], { type: "image/svg+xml" });
    const href = URL.createObjectURL(blob);
    save(href, `qr-${slug}.svg`);
    URL.revokeObjectURL(href);
  }, [url, slug]);

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const btn = "inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="grid gap-8 md:grid-cols-[auto_1fr]">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview ? <img src={preview} alt={`QR code for ${url}`} width={240} height={240} className="rounded-lg border border-line bg-white" /> : <div className="h-60 w-60 rounded-lg bg-surface-2" />}
      </div>
      <div className="space-y-5">
        {!ok && (
          <div role="alert" className="flex gap-3 rounded-lg border border-amber-500/50 bg-amber-500/10 p-4 text-sm">
            <TriangleAlert aria-hidden className="mt-0.5 shrink-0 text-amber-500" size={18} />
            <p>
              <strong>Not a production URL.</strong> The site URL is currently <code>{siteUrl}</code>. Downloads are disabled so a temporary address is never printed. Set <code>NEXT_PUBLIC_SITE_URL</code> to your permanent https domain and redeploy.
            </p>
          </div>
        )}
        <div>
          <label htmlFor="qr-target" className="mb-1 block text-sm text-muted">QR destination</label>
          <select id="qr-target" value={path} onChange={(e) => setPath(e.target.value)} className="min-h-11 w-full rounded-lg border border-line bg-surface px-3 py-2 text-base sm:text-sm">
            <option value="">Portfolio home (primary QR code)</option>
            {targets.map((t) => <option key={t.path} value={t.path}>{t.label}</option>)}
          </select>
          <p className="mt-2 break-all text-sm text-muted">Encodes: <span className="text-fg">{url}</span></p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={btn} disabled={!ok} onClick={() => png(1024, `qr-${slug}.png`)}><Download size={16} aria-hidden />PNG</button>
          <button className={btn} disabled={!ok} onClick={svg}><Download size={16} aria-hidden />SVG</button>
          <button className={btn} disabled={!ok} onClick={() => png(3600, `qr-${slug}-print-3600px.png`)}><Download size={16} aria-hidden />Print-ready PNG (3600 px)</button>
          <button className={btn} onClick={copy}><Copy size={16} aria-hidden />{copied ? "Copied" : "Copy URL"}</button>
        </div>
        <p className="text-sm text-muted">Black on white, error correction level Q, 4-module quiet zone. Print at no smaller than 2 × 2 cm and test-scan with both an Android and an iPhone camera before printing.</p>
      </div>
    </div>
  );
}
