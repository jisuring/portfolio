"use client";

import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";

type Entry = { id: number; created_at: string; name: string; message: string };

const { supabaseUrl, supabaseKey } = site.guestbook;
const configured = Boolean(supabaseUrl && supabaseKey);
const endpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/guestbook`;
const headers = { apikey: supabaseKey, "Content-Type": "application/json" };

const NAME_MAX = 30;
const MESSAGE_MAX = 500;
const COOLDOWN_MS = 30_000;

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; text: string };

export default function Guestbook() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState(""); // 사람에게는 보이지 않는 칸. 채워져 있으면 스팸으로 봅니다.
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const load = useCallback(async () => {
    if (!configured) return;
    setLoadError(false);
    try {
      const res = await fetch(
        `${endpoint}?select=id,created_at,name,message&order=created_at.desc&limit=100`,
        { headers, cache: "no-store" },
      );
      if (!res.ok) throw new Error(String(res.status));
      setEntries(await res.json());
    } catch {
      setLoadError(true);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    const m = message.trim();
    if (!n || !m) {
      setStatus({ kind: "error", text: "이름과 남길 말을 모두 적어 주세요." });
      return;
    }
    if (trap) {
      setStatus({ kind: "sent" });
      return;
    }
    let last = 0;
    try {
      last = Number(localStorage.getItem("guestbook-last") ?? 0);
    } catch {}
    if (Date.now() - last < COOLDOWN_MS) {
      setStatus({ kind: "error", text: "방금 글을 남기셨어요. 30초 뒤에 다시 남길 수 있어요." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify({ name: n, message: m }),
      });
      if (!res.ok) throw new Error(String(res.status));
      try {
        localStorage.setItem("guestbook-last", String(Date.now()));
      } catch {}
      setName("");
      setMessage("");
      setStatus({ kind: "sent" });
    } catch {
      setStatus({
        kind: "error",
        text: "글을 저장하지 못했어요. 인터넷 연결을 확인하고 다시 남겨 주세요.",
      });
    }
  }

  if (!configured) {
    return (
      <p className="guestbook-note muted">
        방명록을 준비하고 있어요. 그동안은 아래 메일로 인사를 남겨 주세요.
      </p>
    );
  }

  return (
    <div className="guestbook">
      <form className="guestbook-form" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="gb-name">이름</label>
          <input
            id="gb-name"
            value={name}
            maxLength={NAME_MAX}
            autoComplete="nickname"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="gb-message">남길 말</label>
          <textarea
            id="gb-message"
            value={message}
            maxLength={MESSAGE_MAX}
            rows={4}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <span className="counter muted" aria-live="polite">
            {message.length} / {MESSAGE_MAX}
          </span>
        </div>
        <div className="trap" aria-hidden="true">
          <label htmlFor="gb-website">웹사이트</label>
          <input
            id="gb-website"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </div>
        <div className="form-foot">
          <button type="submit" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "남기는 중" : "남기기"}
          </button>
          <p className="form-status" role="status">
            {status.kind === "sent" && "남겼어요. 확인한 뒤 방명록에 보여 드릴게요."}
            {status.kind === "error" && <span className="error">{status.text}</span>}
          </p>
        </div>
      </form>

      <section className="guestbook-list" aria-label="남겨진 글">
        {loadError && (
          <p className="muted">
            글을 불러오지 못했어요.{" "}
            <button type="button" className="text-button" onClick={load}>
              다시 불러오기
            </button>
          </p>
        )}
        {!loadError && entries === null && <p className="muted">불러오는 중</p>}
        {entries?.length === 0 && (
          <p className="muted">아직 남겨진 글이 없어요. 첫 글을 남겨 주세요.</p>
        )}
        {entries && entries.length > 0 && (
          <ul>
            {entries.map((e) => (
              <li key={e.id} className="entry">
                <p className="entry-message">{e.message}</p>
                <p className="entry-meta muted">
                  {e.name}, <time dateTime={e.created_at}>{dateFormat.format(new Date(e.created_at))}</time>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
