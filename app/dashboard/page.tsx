"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supbase";
import { useRouter } from "next/navigation";
import {
  Globe,
  FileText,
  Type,
  Calendar,
  Trash2,
  Plus,
  LogOut,
} from "lucide-react";

interface QRCodeHistory {
  id: string;
  type: string;
  content: string;
  created_at: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");

  const [history, setHistory] = useState<QRCodeHistory[]>([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    // Load profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("name")
      .eq("id", user.id)
      .single();

    if (profile) {
      setName(profile.name);
    }

    // Load QR history
    const { data } = await supabase
      .from("qr_codes")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (data) {
      setHistory(data);
    }

    setLoading(false);
  }
  async function handleLogout() {
  await supabase.auth.signOut();
  router.replace("/login");
}

  async function deleteQR(id: string) {
    const confirmDelete = confirm(
      "Delete this QR history?"
    );

    if (!confirmDelete) return;

    await supabase
      .from("qr_codes")
      .delete()
      .eq("id", id);

    loadDashboard();
  }

  const websiteCount = history.filter(
    (q) => q.type === "website"
  ).length;

  const pdfCount = history.filter(
    (q) => q.type === "pdf"
  ).length;

  const textCount = history.filter(
    (q) => q.type === "text"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">

      <div className="flex items-center justify-between">

  <div>

    <h1 className="text-4xl font-bold">
      Welcome {name || "User"} 👋
    </h1>

    <p className="mt-2 text-gray-500">
      Manage all your generated QR codes.
    </p>

  </div>

  <div className="flex gap-3">

    <button
      onClick={() => router.push("/qr-generator")}
      className="flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-white hover:opacity-90"
    >
      <Plus size={18} />
      Create QR
    </button>

    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700"
    >
      <LogOut size={18} />
      Logout
    </button>

  </div>

</div>

      {/* Stats */}

      <div className="mt-10 grid gap-6 md:grid-cols-4">

        <div className="rounded-xl border p-6">
          <p className="text-gray-500">
            Total QR
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {history.length}
          </h2>
        </div>

        <div className="rounded-xl border p-6">

          <p className="text-gray-500">
            Website
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {websiteCount}
          </h2>

        </div>

        <div className="rounded-xl border p-6">

          <p className="text-gray-500">
            PDF
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {pdfCount}
          </h2>

        </div>

        <div className="rounded-xl border p-6">

          <p className="text-gray-500">
            Text
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {textCount}
          </h2>

        </div>

      </div>

      {/* History */}

      <div className="mt-10">

        <h2 className="mb-6 text-2xl font-bold">
          Recent QR History
        </h2>

        {history.length === 0 ? (

          <div className="rounded-xl border p-10 text-center">

            <p className="text-gray-500">
              No QR codes generated yet.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {history.map((item) => (

              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border p-5"
              >

                <div>

                  <div className="flex items-center gap-2">

                    {item.type === "website" && (
                      <Globe size={18} />
                    )}

                    {item.type === "pdf" && (
                      <FileText size={18} />
                    )}

                    {item.type === "text" && (
                      <Type size={18} />
                    )}

                    <span className="font-semibold capitalize">
                      {item.type}
                    </span>

                  </div>

                  <p className="mt-2 break-all text-gray-600">
                    {item.content}
                  </p>

                  <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">

                    <Calendar size={14} />

                    {new Date(
                      item.created_at
                    ).toLocaleString()}

                  </div>

                </div>

                <button
                  onClick={() =>
                    deleteQR(item.id)
                  }
                  className="rounded-lg border p-3 transition hover:bg-red-50"
                >
                  <Trash2
                    size={18}
                    className="text-red-600"
                  />
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}