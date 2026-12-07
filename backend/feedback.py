"""
GenePharm — Safe User Feedback & Unanswered Query Store
Records user evaluations (helpful, inaccurate, irrelevant, incomplete) and
unanswered / out-of-KB queries in append-only JSONL files for administrator review.

GOVERNANCE RULE:
  User feedback NEVER directly alters verified scientific monographs,
  CPIC/DPWG/FDA clinical guidelines, or the RAG index without expert review.
"""

import collections
import datetime
import json
import threading
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
DATA_DIR = BACKEND_DIR / "data"
FEEDBACK_LOG = DATA_DIR / "feedback_log.jsonl"
UNANSWERED_LOG = DATA_DIR / "unanswered_log.jsonl"

VALID_RATINGS = {"helpful", "inaccurate", "irrelevant", "incomplete"}


class FeedbackStore:
    def __init__(self, data_dir: Path = DATA_DIR):
        self.data_dir = Path(data_dir)
        self.feedback_path = self.data_dir / "feedback_log.jsonl"
        self.unanswered_path = self.data_dir / "unanswered_log.jsonl"
        self._lock = threading.Lock()

    def _append_jsonl(self, path: Path, record: dict):
        with self._lock:
            self.data_dir.mkdir(parents=True, exist_ok=True)
            with path.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps(record, ensure_ascii=False) + "\n")

    def _read_jsonl(self, path: Path, limit: int = 500):
        if not path.exists():
            return []
        rows = []
        with self._lock:
            try:
                lines = path.read_text(encoding="utf-8").splitlines()
                for line in lines[-limit:]:
                    line = line.strip()
                    if not line:
                        continue
                    try:
                        rows.append(json.loads(line))
                    except json.JSONDecodeError:
                        continue
            except Exception:
                return []
        return rows

    def record_feedback(
        self,
        rating: str,
        session_id: str = "",
        message_id: str = "",
        user_question: str = "",
        assistant_excerpt: str = "",
        intent: str = "",
        lang: str = "en",
        comment: str = ""
    ) -> dict:
        rating_norm = (rating or "").strip().lower()
        if rating_norm not in VALID_RATINGS:
            raise ValueError(f"Invalid rating. Must be one of: {', '.join(sorted(VALID_RATINGS))}")

        record = {
            "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "rating": rating_norm,
            "sessionId": str(session_id or "")[:64],
            "messageId": str(message_id or "")[:64],
            "intent": str(intent or "")[:40],
            "lang": "id" if lang == "id" else "en",
            "userQuestion": str(user_question or "")[:400],
            "assistantExcerpt": str(assistant_excerpt or "")[:400],
            "comment": str(comment or "")[:500],
            "verificationStatus": "pending_expert_review"
        }
        self._append_jsonl(self.feedback_path, record)
        return record

    def record_unanswered(
        self,
        query: str,
        reason: str,
        missing_entities=None,
        intent: str = "",
        lang: str = "en",
        session_id: str = ""
    ):
        record = {
            "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "query": str(query or "")[:400],
            "reason": str(reason or "out_of_kb")[:60],
            "missingEntities": list(missing_entities or [])[:6],
            "intent": str(intent or "")[:40],
            "lang": "id" if lang == "id" else "en",
            "sessionId": str(session_id or "")[:64]
        }
        try:
            self._append_jsonl(self.unanswered_path, record)
        except Exception:
            pass

    def get_admin_summary(self) -> dict:
        fb_rows = self._read_jsonl(self.feedback_path, limit=1000)
        un_rows = self._read_jsonl(self.unanswered_path, limit=500)

        rating_counts = collections.Counter(r.get("rating", "unknown") for r in fb_rows)
        negative_intents = collections.Counter(
            r.get("intent") or "unknown"
            for r in fb_rows
            if r.get("rating") in ("inaccurate", "irrelevant", "incomplete")
        )
        missing_counter = collections.Counter()
        for r in un_rows:
            for ent in r.get("missingEntities") or []:
                missing_counter[ent] += 1

        return {
            "totalFeedback": len(fb_rows),
            "ratings": {k: rating_counts.get(k, 0) for k in sorted(VALID_RATINGS)},
            "topErrorIntents": [
                {"intent": intent, "count": cnt}
                for intent, cnt in negative_intents.most_common(8)
            ],
            "totalUnansweredLogged": len(un_rows),
            "topMissingTopics": [
                {"topic": topic, "count": cnt}
                for topic, cnt in missing_counter.most_common(10)
            ],
            "recentUnanswered": un_rows[-10:],
            "recentNegativeFeedback": [
                r for r in fb_rows if r.get("rating") != "helpful"
            ][-10:],
            "governanceNote": (
                "User feedback is logged strictly for human administrator review and RAG/KB improvement. "
                "It never auto-modifies verified GenePharm scientific data or retrains the AI model automatically."
            )
        }

