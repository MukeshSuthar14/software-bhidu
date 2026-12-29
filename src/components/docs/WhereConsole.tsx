"use client";

import { useState } from "react";

const USERS = [
  { id: 40, name: "Asha" },
  { id: 41, name: "Imran" },
  { id: 42, name: "Raj" },
  { id: 43, name: "Meera" },
  { id: 44, name: "John" },
];

const START_MESSAGE = "Kaam: sirf id 42 ka naam Rahul karna hai.";

export function WhereConsole() {
  const [rows, setRows] = useState(USERS);
  /** Rows as they were at BEGIN; null when no transaction is open */
  const [backup, setBackup] = useState<typeof USERS | null>(null);
  const [message, setMessage] = useState(START_MESSAGE);

  function begin() {
    if (backup) return;
    setBackup(rows);
    setMessage("Transaction khula. Ab galti hui toh ROLLBACK bacha lega.");
  }

  function update(onlyId?: number) {
    setRows(
      rows.map((row) =>
        onlyId === undefined || row.id === onlyId ? { ...row, name: "Rahul" } : row
      )
    );
    const count = onlyId === undefined ? rows.length : 1;
    const next = backup ? "COMMIT ya ROLLBACK?" : "BEGIN nahi tha, seedha save ho gaya.";
    setMessage(`${count} row${count > 1 ? "s" : ""} updated. ${next}`);
  }

  function rollback() {
    if (!backup) {
      setMessage("Kuch wapas nahi aaya. ROLLBACK sirf khule transaction mein chalta hai.");
      return;
    }
    setRows(backup);
    setBackup(null);
    setMessage("Sab wapas. BEGIN ne naukri bacha li.");
  }

  function commit() {
    if (!backup) {
      setMessage("Koi transaction khula nahi hai.");
      return;
    }
    setBackup(null);
    const isCorrect = rows.every((row, index) =>
      row.id === 42 ? row.name === "Rahul" : row.name === USERS[index].name
    );
    setMessage(
      isCorrect ? "Pakka save. Sirf id 42 badla, ekdum sahi." : "Pakka save. Ab ROLLBACK bhi nahi bachayega."
    );
  }

  function restore() {
    setRows(USERS);
    setBackup(null);
    setMessage(START_MESSAGE);
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <table className="w-full self-start text-left">
          <caption className="mb-2 text-left text-mist">users</caption>
          <tbody>
            {rows.map(({ id, name }) => {
              const isDamaged = name === "Rahul" && id !== 42;
              return (
                <tr key={id} className="border-t border-rule">
                  <td className="py-1.5 pr-4 text-mist tabular-nums">{id}</td>
                  <td
                    className={`led w-full text-2xl ${isDamaged ? "text-alert" : ""}`}
                  >
                    {name}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex flex-col items-start gap-3 font-mono text-base">
          <button type="button" onClick={begin} className="btn">BEGIN</button>
          <button type="button" onClick={() => update()} className="btn text-left">
            UPDATE users SET name = &apos;Rahul&apos;
          </button>
          <button type="button" onClick={() => update(42)} className="btn text-left">
            UPDATE users SET name = &apos;Rahul&apos; WHERE id = 42
          </button>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={rollback} className="btn">ROLLBACK</button>
            <button type="button" onClick={commit} className="btn">COMMIT</button>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
        <p role="status" className="min-h-14 flex-1 basis-64 text-xl font-semibold">{message}</p>
        <button type="button" onClick={restore} className="btn">Restore table</button>
      </div>
    </>
  );
}
